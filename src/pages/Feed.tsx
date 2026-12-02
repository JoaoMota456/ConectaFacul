import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  IonText,
  IonTitle,
  IonToast,
  IonToolbar,
  RefresherEventDetail,
} from '@ionic/react';
import { Post, User } from '../models/Post';
import { PostCard } from '../components/PostCard';
import { sharePostNative } from '../services/nativeBridge';

interface FeedProps {
  currentUser: User;
  posts: Post[];
  onToggleLike: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onDeletePost: (postId: string) => void;
  onRefresh: () => void;
}

export const Feed: React.FC<FeedProps> = ({
  currentUser,
  posts,
  onToggleLike,
  onAddComment,
  onDeletePost,
  onRefresh,
}) => {
  const [toastMsg, setToastMsg] = useState('');

  const handleRefresh = (event: CustomEvent<RefresherEventDetail>) => {
    onRefresh();
    setTimeout(() => event.detail.complete(), 300);
  };

  const handleShare = async (post: Post) => {
    const shared = await sharePostNative(
      `Post de ${post.authorName} no ConectaFacul`,
      `${post.content}\n\n— @${post.authorUsername}`
    );
    if (shared) {
      setToastMsg('Publicação pronta para compartilhar!');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>ConectaFacul</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent />
        </IonRefresher>

        {posts.length === 0 ? (
          <div className="ion-padding ion-text-center" style={{ marginTop: '48px' }}>
            <IonText color="medium">
              Nenhuma publicação ainda. Vá na aba "Publicar" para criar a primeira!
            </IonText>
          </div>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              currentUser={currentUser}
              onToggleLike={onToggleLike}
              onAddComment={onAddComment}
              onShare={handleShare}
              onDelete={onDeletePost}
            />
          ))
        )}

        <IonToast
          isOpen={Boolean(toastMsg)}
          message={toastMsg}
          duration={2000}
          onDidDismiss={() => setToastMsg('')}
        />
      </IonContent>
    </IonPage>
  );
};
