import os

def create_bigdata_md():
    root_dir = '/Users/jon/Desktop/Antigravity開發/IFRSrepotAgent'
    output_file = os.path.join(root_dir, 'BIGDATA.md')
    
    # Files to exclude
    exclude_dirs = {'_archive', 'node_modules', '.git', 'dist', 'build', 'temp_esg_module', 'extracted_content'}
    exclude_files = {'BIGDATA.md', 'package.json', 'tsconfig.json'} # Add others if needed

    md_files = []

    for root, dirs, files in os.walk(root_dir):
        # Modify dirs in-place to skip excluded directories
        dirs[:] = [d for d in dirs if d not in exclude_dirs]
        
        for file in files:
            if file.endswith('.md') and file not in exclude_files:
                full_path = os.path.join(root, file)
                md_files.append(full_path)

    # Sort files for consistent order (e.g., root files first, then by path)
    md_files.sort(key=lambda x: (x.count(os.sep), x))

    with open(output_file, 'w', encoding='utf-8') as outfile:
        outfile.write('# BIGDATA: Project Documentation Aggregation\n\n')
        outfile.write('> This file is auto-generated and contains the content of all markdown documentation in the project.\n\n')
        
        # Table of Contents
        outfile.write('## Table of Contents\n\n')
        for file_path in md_files:
            rel_path = os.path.relpath(file_path, root_dir)
            anchor = rel_path.replace('/', '-').replace('.', '-').replace(' ', '-').lower()
            outfile.write(f'- [{rel_path}](#file-{anchor})\n')
        
        outfile.write('\n---\n\n')

        # File Contents
        for file_path in md_files:
            rel_path = os.path.relpath(file_path, root_dir)
            anchor = rel_path.replace('/', '-').replace('.', '-').replace(' ', '-').lower()
            
            outfile.write(f'<a id="file-{anchor}"></a>\n')
            outfile.write(f'# File: {rel_path}\n\n')
            outfile.write('```markdown\n')
            
            try:
                with open(file_path, 'r', encoding='utf-8') as infile:
                    content = infile.read()
                    outfile.write(content)
            except Exception as e:
                outfile.write(f'Error reading file: {e}')
            
            outfile.write('\n```\n\n')
            outfile.write('---\n\n')

    print(f'Successfully created {output_file} with {len(md_files)} files.')

if __name__ == '__main__':
    create_bigdata_md()
