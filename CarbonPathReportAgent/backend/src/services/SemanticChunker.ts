export interface ChunkMetadata {
    chunkType: 'chapter' | 'topic' | 'paragraph';
    chapter?: string;
    topic?: string;
    section?: string;
    pageNumber?: number;
    // Generated Content Metadata
    projectId?: string;
    type?: string;
    contentType?: string;
    itemType?: string;
    itemId?: string;
    [key: string]: any;
}

export interface TextChunk {
    index: number;
    text: string;
    metadata: ChunkMetadata;
}

export interface ChunkingOptions {
    maxChunkSize?: number;      // Maximum words per chunk (default: 1000)
    minChunkSize?: number;      // Minimum words per chunk (default: 100)
    preserveParagraphs?: boolean; // Try to keep paragraphs intact (default: true)
}

export class SemanticChunker {
    private readonly defaultOptions: Required<ChunkingOptions> = {
        maxChunkSize: 1000,
        minChunkSize: 100,
        preserveParagraphs: true
    };

    /**
     * Chapter patterns (Chinese and English)
     */
    private readonly chapterPatterns = [
        /^第[一二三四五六七八九十百\d]+章[\s:：]/m,
        /^Chapter\s+\d+[\s:：]/im,
        /^\d+\.\s+[A-Z\u4e00-\u9fa5]/m,
        /^[A-Z][A-Z\s]+$/m  // All caps titles
    ];

    /**
     * Topic/Section patterns
     */
    private readonly topicPatterns = [
        /^\d+\.\d+[\s:：]/m,           // 1.1, 2.3
        /^[一二三四五六七八九十]+、/m,  // 一、二、
        /^\([一二三四五]\)/m,          // (一)(二)
        /^[A-Z]\.\s+/m                 // A. B. C.
    ];

    /**
     * Perform semantic chunking on text
     */
    chunk(text: string, options?: ChunkingOptions): TextChunk[] {
        const opts = { ...this.defaultOptions, ...options };
        const chunks: TextChunk[] = [];

        // Step 1: Split by chapters
        const chapters = this.splitByChapters(text);

        let chunkIndex = 0;
        for (const chapter of chapters) {
            // Step 2: Split chapter by topics
            const topics = this.splitByTopics(chapter.text);

            for (const topic of topics) {
                // Step 3: Split topic by paragraphs if needed
                const topicChunks = this.splitByParagraphs(
                    topic.text,
                    opts.maxChunkSize,
                    opts.minChunkSize
                );

                for (const chunkText of topicChunks) {
                    chunks.push({
                        index: chunkIndex++,
                        text: chunkText.trim(),
                        metadata: {
                            chunkType: this.determineChunkType(chapter.title, topic.title),
                            chapter: chapter.title,
                            topic: topic.title,
                            section: `${chapter.title} > ${topic.title}`
                        }
                    });
                }
            }
        }

        return chunks;
    }

    /**
     * Split text by chapter markers
     */
    private splitByChapters(text: string): Array<{ title: string; text: string }> {
        const chapters: Array<{ title: string; text: string }> = [];
        const lines = text.split('\n');

        let currentChapter = { title: '前言', text: '' };
        let inChapter = false;

        for (const line of lines) {
            const isChapterStart = this.chapterPatterns.some(pattern => pattern.test(line));

            if (isChapterStart) {
                // Save previous chapter
                if (currentChapter.text.trim()) {
                    chapters.push(currentChapter);
                }

                // Start new chapter
                currentChapter = {
                    title: line.trim(),
                    text: ''
                };
                inChapter = true;
            } else {
                currentChapter.text += line + '\n';
            }
        }

        // Add last chapter
        if (currentChapter.text.trim()) {
            chapters.push(currentChapter);
        }

        return chapters.length > 0 ? chapters : [{ title: '內容', text }];
    }

    /**
     * Split chapter text by topic markers
     */
    private splitByTopics(text: string): Array<{ title: string; text: string }> {
        const topics: Array<{ title: string; text: string }> = [];
        const lines = text.split('\n');

        let currentTopic = { title: '', text: '' };

        for (const line of lines) {
            const isTopicStart = this.topicPatterns.some(pattern => pattern.test(line));

            if (isTopicStart) {
                // Save previous topic
                if (currentTopic.text.trim()) {
                    topics.push(currentTopic);
                }

                // Start new topic
                currentTopic = {
                    title: line.trim(),
                    text: ''
                };
            } else {
                currentTopic.text += line + '\n';
            }
        }

        // Add last topic
        if (currentTopic.text.trim()) {
            topics.push(currentTopic);
        }

        return topics.length > 0 ? topics : [{ title: '', text }];
    }

    /**
     * Split text by paragraphs, respecting max chunk size
     */
    private splitByParagraphs(
        text: string,
        maxSize: number,
        minSize: number
    ): string[] {
        const paragraphs = text.split(/\n\n+/).filter(p => p.trim());
        const chunks: string[] = [];
        let currentChunk = '';

        for (const para of paragraphs) {
            const paraWords = para.split(/\s+/).length;

            // If a single paragraph is too large, split it by sentences
            if (paraWords > maxSize) {
                // First, flush current chunk if it exists
                if (currentChunk) {
                    chunks.push(currentChunk.trim());
                    currentChunk = '';
                }

                // Split large paragraph
                const sentences = para.match(/[^.!?]+[.!?]+[\s\n]*/g) || [para];
                let tempChunk = '';

                for (const sentence of sentences) {
                    const sentenceWords = sentence.split(/\s+/).length;
                    const tempWords = tempChunk.split(/\s+/).length;

                    if (tempWords + sentenceWords > maxSize && tempWords >= minSize) {
                        chunks.push(tempChunk.trim());
                        tempChunk = sentence;
                    } else {
                        tempChunk += sentence;
                    }
                }
                if (tempChunk.trim()) {
                    chunks.push(tempChunk.trim());
                }
                continue;
            }

            const currentWords = currentChunk.split(/\s+/).length;

            if (currentWords + paraWords > maxSize && currentWords >= minSize) {
                // Current chunk is full, start new one
                chunks.push(currentChunk.trim());
                currentChunk = para;
            } else {
                // Add to current chunk
                currentChunk += (currentChunk ? '\n\n' : '') + para;
            }
        }

        // Add remaining chunk
        if (currentChunk.trim()) {
            chunks.push(currentChunk.trim());
        }

        return chunks.length > 0 ? chunks : [text];
    }

    /**
     * Determine chunk type based on hierarchy
     */
    private determineChunkType(
        chapter?: string,
        topic?: string
    ): 'chapter' | 'topic' | 'paragraph' {
        if (chapter && !topic) return 'chapter';
        if (topic) return 'topic';
        return 'paragraph';
    }

    /**
     * Get chunk statistics
     */
    getStatistics(chunks: TextChunk[]): {
        totalChunks: number;
        avgChunkSize: number;
        chapterCount: number;
        topicCount: number;
    } {
        const chapterChunks = chunks.filter(c => c.metadata.chunkType === 'chapter');
        const topicChunks = chunks.filter(c => c.metadata.chunkType === 'topic');

        const totalWords = chunks.reduce(
            (sum, chunk) => sum + chunk.text.split(/\s+/).length,
            0
        );

        return {
            totalChunks: chunks.length,
            avgChunkSize: Math.round(totalWords / chunks.length),
            chapterCount: new Set(chunks.map(c => c.metadata.chapter)).size,
            topicCount: topicChunks.length
        };
    }
}

export const semanticChunker = new SemanticChunker();
