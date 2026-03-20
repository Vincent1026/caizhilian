import React, { useState } from 'react';
import { MessageCircle, ThumbsUp, Reply, Send, User, MoreVertical } from 'lucide-react';
import { Comment } from '@/types';
import { useAuth } from '@/contexts/AuthContext';

interface CommentSectionProps {
  contentId: string;
  contentType: 'news' | 'event' | 'achievement';
  comments: Comment[];
  onAddComment: (content: string) => void;
  onLikeComment: (commentId: string) => void;
  onReplyComment: (commentId: string, content: string) => void;
}

const CommentSection: React.FC<CommentSectionProps> = ({
  contentId,
  contentType,
  comments,
  onAddComment,
  onLikeComment,
  onReplyComment,
}) => {
  const { isAuthenticated, user } = useAuth();
  const [newComment, setNewComment] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() && isAuthenticated) {
      onAddComment(newComment.trim());
      setNewComment('');
    }
  };

  const handleSubmitReply = (commentId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (replyContent.trim() && isAuthenticated) {
      onReplyComment(commentId, replyContent.trim());
      setReplyContent('');
      setReplyTo(null);
    }
  };

  const toggleExpandReplies = (commentId: string) => {
    const newExpanded = new Set(expandedComments);
    if (newExpanded.has(commentId)) {
      newExpanded.delete(commentId);
    } else {
      newExpanded.add(commentId);
    }
    setExpandedComments(newExpanded);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return '刚刚';
    if (diffMins < 60) return `${diffMins}分钟前`;
    if (diffHours < 24) return `${diffHours}小时前`;
    if (diffDays < 7) return `${diffDays}天前`;
    return date.toLocaleDateString('zh-CN');
  };

  const CommentCard: React.FC<{ comment: Comment; isReply?: boolean }> = ({ comment, isReply = false }) => {
    const hasReplies = comment.replies && comment.replies.length > 0;
    const showReplies = expandedComments.has(comment.id);

    return (
      <div className={`${isReply ? 'ml-12 mt-3' : ''}`}>
        <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              {comment.userAvatar ? (
                <img
                  src={comment.userAvatar}
                  alt={comment.userName}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-gray-900">{comment.userName}</span>
                  <span className="text-sm text-gray-500">{formatDate(comment.createdAt)}</span>
                </div>
                <button className="text-gray-400 hover:text-gray-600 transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              <p className="text-gray-700 mb-3 leading-relaxed">{comment.content}</p>

              <div className="flex items-center space-x-4">
                <button
                  onClick={() => onLikeComment(comment.id)}
                  className={`flex items-center space-x-1 text-sm transition-colors ${
                    comment.isLiked ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'
                  }`}
                >
                  <ThumbsUp className={`w-4 h-4 ${comment.isLiked ? 'fill-current' : ''}`} />
                  <span>{comment.likes}</span>
                </button>

                {!isReply && (
                  <button
                    onClick={() => {
                      setReplyTo(comment.id);
                      setReplyContent('');
                    }}
                    className="flex items-center space-x-1 text-sm text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <Reply className="w-4 h-4" />
                    <span>回复</span>
                  </button>
                )}
              </div>

              {/* Reply Input */}
              {replyTo === comment.id && isAuthenticated && (
                <form onSubmit={(e) => handleSubmitReply(comment.id, e)} className="mt-3">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      placeholder="回复评论..."
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                      autoFocus
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1"
                    >
                      <Send className="w-4 h-4" />
                      <span className="text-sm">发送</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Replies */}
              {hasReplies && !isReply && (
                <div className="mt-4">
                  <button
                    onClick={() => toggleExpandReplies(comment.id)}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    {showReplies ? '收起' : `查看 ${comment.replies!.length} 条回复`}
                  </button>

                  {showReplies && (
                    <div className="mt-3 space-y-3">
                      {comment.replies!.map((reply) => (
                        <CommentCard key={reply.id} comment={reply} isReply />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Comment Form */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center space-x-3 mb-4">
          <MessageCircle className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-900">
            评论 ({comments.length})
          </h3>
        </div>

        {isAuthenticated ? (
          <form onSubmit={handleSubmitComment} className="space-y-4">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="发表您的看法..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!newComment.trim()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>发表评论</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 mb-3">登录后发表评论</p>
            <a href="/login" className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              立即登录
            </a>
          </div>
        )}
      </div>

      {/* Comments List */}
      {comments.length > 0 ? (
        <div className="space-y-4">
          {comments.map((comment) => (
            <CommentCard key={comment.id} comment={comment} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">还没有评论，快来抢沙发吧！</p>
        </div>
      )}
    </div>
  );
};

export default CommentSection;
export { CommentSection };
