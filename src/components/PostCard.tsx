import React, { useState } from 'react';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonText,
} from '@ionic/react';
import {
  chatbubbleOutline,
  heart,
  heartOutline,
  sendOutline,
  shareSocialOutline,
  trashOutline,
} from 'ionicons/icons';
import { Post, User } from '../models/Post';

interface PostCardProps {
  post: Post;
  currentUser: User;
  onToggleLike: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onShare: (post: Post) => void;
  onDelete?: (postId: string) => void;
}

function formatRelativeTime(isoDate: string): string {
  const diffMinutes = Math.max(1, Math.floor((Date.now() - new Date(isoDate).getTime()) / 60000));
  if (diffMinutes < 60) return `${diffMinutes} min`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} h`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} d`;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  currentUser,
  onToggleLike,
  onAddComment,
  onShare,
  onDelete,
}) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');

  const isLiked = post.likedBy.includes(currentUser.id);
  const isOwner = post.authorId === currentUser.id;
  const initials = post.authorName
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  const handleSubmitComment = () => {
    if (!commentText.trim()) return;
    onAddComment(post.id, commentText);
    setCommentText('');
  };

  return (
    <IonCard style={{ marginInline: '12px', marginBlock: '10px', borderRadius: '14px' }}>
      <IonCardHeader style={{ paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: post.authorAvatarColor,
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '14px',
              }}
            >
              {initials}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '15px' }}>{post.authorName}</div>
              <IonText color="medium" style={{ fontSize: '12px' }}>
                @{post.authorUsername} · {formatRelativeTime(post.createdAt)}
              </IonText>
            </div>
          </div>

          {isOwner && onDelete && (
            <IonButton
              fill="clear"
              color="danger"
              size="small"
              aria-label="Excluir publicação"
              onClick={() => onDelete(post.id)}
            >
              <IonIcon icon={trashOutline} slot="icon-only" />
            </IonButton>
          )}
        </div>
      </IonCardHeader>

      <IonCardContent>
        <p style={{ fontSize: '15px', lineHeight: 1.45, marginBottom: '12px', whiteSpace: 'pre-wrap' }}>
          {post.content}
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid var(--ion-color-light-shade, #e5e7eb)',
            paddingTop: '6px',
          }}
        >
          <IonButton
            fill="clear"
            size="small"
            color={isLiked ? 'danger' : 'medium'}
            onClick={() => onToggleLike(post.id)}
          >
            <IonIcon icon={isLiked ? heart : heartOutline} slot="start" />
            {post.likedBy.length}
          </IonButton>

          <IonButton
            fill="clear"
            size="small"
            color="medium"
            onClick={() => setShowComments((prev) => !prev)}
          >
            <IonIcon icon={chatbubbleOutline} slot="start" />
            {post.comments.length}
          </IonButton>

          <IonButton fill="clear" size="small" color="primary" onClick={() => onShare(post)}>
            <IonIcon icon={shareSocialOutline} slot="start" />
            Compartilhar
          </IonButton>
        </div>

        {showComments && (
          <div style={{ marginTop: '10px', paddingTop: '8px', borderTop: '1px solid #f0f0f0' }}>
            {post.comments.length > 0 && (
              <IonList lines="none" style={{ padding: 0, marginBottom: '8px' }}>
                {post.comments.map((comment) => (
                  <IonItem key={comment.id} style={{ '--padding-start': '0px', '--min-height': '36px' }}>
                    <IonLabel className="ion-text-wrap" style={{ fontSize: '13px' }}>
                      <strong>{comment.authorName}</strong>{' '}
                      <IonText color="medium">@{comment.authorUsername}</IonText>
                      <div>{comment.text}</div>
                    </IonLabel>
                  </IonItem>
                ))}
              </IonList>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IonInput
                value={commentText}
                placeholder="Escreva um comentário..."
                fill="outline"
                onIonInput={(e) => setCommentText(String(e.detail.value ?? ''))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSubmitComment();
                }}
              />
              <IonButton size="small" onClick={handleSubmitComment} disabled={!commentText.trim()}>
                <IonIcon icon={sendOutline} slot="icon-only" />
              </IonButton>
            </div>
          </div>
        )}
      </IonCardContent>
    </IonCard>
  );
};
