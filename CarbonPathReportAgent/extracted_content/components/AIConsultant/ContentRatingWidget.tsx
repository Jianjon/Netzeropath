import React, { useState } from 'react';
import { ContentRating } from '../../types/learningTypes';

interface ContentRatingWidgetProps {
    unitId: string;
    unitTopic: string;
    curriculumId: string;
    userId: string;
    industry: string;
    knowledgeLevel: number;
    onSubmit: (rating: Omit<ContentRating, 'createdAt'>) => Promise<void>;
}

const aspectLabels = {
    clarity: '內容清晰度',
    relevance: '與工作的相關性',
    depth: '深度是否適當',
    usefulness: '實用性'
};

export const ContentRatingWidget: React.FC<ContentRatingWidgetProps> = ({
    unitId,
    unitTopic,
    curriculumId,
    userId,
    industry,
    knowledgeLevel,
    onSubmit
}) => {
    const [ratings, setRatings] = useState({
        clarity: 0,
        relevance: 0,
        depth: 0,
        usefulness: 0
    });
    const [feedback, setFeedback] = useState('');
    const [showCaseForm, setShowCaseForm] = useState(false);
    const [userCase, setUserCase] = useState<any>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async () => {
        // Validate that at least one rating is given
        if (Object.values(ratings).every(r => r === 0)) {
            alert('請至少為一個維度評分');
            return;
        }

        setIsSubmitting(true);

        try {
            const rating: Omit<ContentRating, 'createdAt'> = {
                unitId,
                unitTopic,
                curriculumId,
                userId,
                ratings,
                feedback: feedback || undefined,
                userCase: userCase || undefined,
                industry,
                knowledgeLevel
            };

            await onSubmit(rating);
            setSubmitted(true);
        } catch (error) {
            console.error('Failed to submit rating:', error);
            alert('提交失敗，請稍後再試');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <div className="mt-6 p-6 bg-green-50 rounded-xl border border-green-200">
                <div className="flex items-center gap-3 text-green-700">
                    <i className="fa-solid fa-check-circle text-2xl"></i>
                    <div>
                        <h4 className="font-bold">感謝您的反饋！</h4>
                        <p className="text-sm">您的評分將幫助我們持續改進課程內容</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="mt-6 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
            <h4 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2">
                <i className="fa-solid fa-star text-yellow-500"></i>
                幫助我們改進課程內容
            </h4>
            <p className="text-sm text-gray-600 mb-4">您的評分將幫助其他學習者獲得更好的內容</p>

            {/* Rating Section */}
            <div className="space-y-3 mb-4">
                {Object.entries(aspectLabels).map(([key, label]) => (
                    <div key={key} className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">{label}</span>
                        <StarRating
                            value={ratings[key as keyof typeof ratings]}
                            onChange={(value) => setRatings(prev => ({ ...prev, [key]: value }))}
                        />
                    </div>
                ))}
            </div>

            {/* Text Feedback */}
            <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="其他建議或想法...（選填）"
                className="w-full p-3 border border-gray-300 rounded-lg mb-4 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
            />

            {/* Share Case Button */}
            <button
                onClick={() => setShowCaseForm(!showCaseForm)}
                className="text-sm text-blue-600 hover:text-blue-700 mb-4 flex items-center gap-1"
            >
                <i className={`fa-solid ${showCaseForm ? 'fa-minus-circle' : 'fa-plus-circle'}`}></i>
                {showCaseForm ? '取消分享案例' : '分享我的實務案例（幫助其他學習者）'}
            </button>

            {/* User Case Form */}
            {showCaseForm && (
                <UserCaseForm
                    onSubmit={(caseData) => setUserCase(caseData)}
                    onCancel={() => {
                        setShowCaseForm(false);
                        setUserCase(null);
                    }}
                />
            )}

            {/* Submit Button */}
            <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium transition-colors"
            >
                {isSubmitting ? (
                    <>
                        <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                        提交中...
                    </>
                ) : (
                    <>
                        <i className="fa-solid fa-paper-plane mr-2"></i>
                        提交評分
                    </>
                )}
            </button>
        </div>
    );
};

// Star Rating Component
const StarRating: React.FC<{ value: number; onChange: (value: number) => void }> = ({ value, onChange }) => {
    const [hover, setHover] = useState(0);

    return (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    onClick={() => onChange(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                    className="text-2xl transition-colors focus:outline-none"
                >
                    <i
                        className={`fa-solid fa-star ${star <= (hover || value) ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                    ></i>
                </button>
            ))}
        </div>
    );
};

// User Case Form Component
const UserCaseForm: React.FC<{
    onSubmit: (caseData: any) => void;
    onCancel: () => void;
}> = ({ onSubmit, onCancel }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [outcome, setOutcome] = useState('');
    const [canShare, setCanShare] = useState(true);

    const handleSubmit = () => {
        if (!title || !description || !outcome) {
            alert('請填寫所有必填欄位');
            return;
        }

        onSubmit({
            title,
            description,
            outcome,
            canShareWithOthers: canShare
        });
    };

    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200 mb-4">
            <h5 className="font-bold text-gray-800 mb-3">分享您的實務案例</h5>

            <div className="space-y-3">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        案例標題 <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="例如：半導體廠的範疇三盤查經驗"
                        className="w-full p-2 border border-gray-300 rounded text-sm"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        案例描述 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="描述您遇到的挑戰、採取的方法..."
                        className="w-full p-2 border border-gray-300 rounded text-sm"
                        rows={3}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        成果與收穫 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        value={outcome}
                        onChange={(e) => setOutcome(e.target.value)}
                        placeholder="最終達成的成果、學到的經驗..."
                        className="w-full p-2 border border-gray-300 rounded text-sm"
                        rows={2}
                    />
                </div>

                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        id="canShare"
                        checked={canShare}
                        onChange={(e) => setCanShare(e.target.checked)}
                        className="rounded"
                    />
                    <label htmlFor="canShare" className="text-sm text-gray-700">
                        我同意將此案例（匿名）分享給其他學習者
                    </label>
                </div>

                <div className="flex gap-2 pt-2">
                    <button
                        onClick={handleSubmit}
                        className="flex-1 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium"
                    >
                        確認分享
                    </button>
                    <button
                        onClick={onCancel}
                        className="flex-1 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium"
                    >
                        取消
                    </button>
                </div>
            </div>
        </div>
    );
};
