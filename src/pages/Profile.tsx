import React, { useEffect, useState } from 'react';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { logOutOutline, phonePortraitOutline } from 'ionicons/icons';
import { Post, User } from '../models/Post';
import { PostCard } from '../components/PostCard';
import { getDeviceSummaryNative, sharePostNative } from '../services/nativeBridge';

interface ProfileProps {
  currentUser: User;
  posts: Post[];
  onToggleLike: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onDeletePost: (postId: string) => void;
  onLogout: () => void;
}

export const Profile: React.FC<ProfileProps> = ({
  currentUser,
  posts,
  onToggleLike,
  onAddComment,
  onDeletePost,
  onLogout,
}) => {
  const [deviceInfo, setDeviceInfo] = useState<{
    model: string;
    androidVersion: string;
    platform: string;
  } | null>(null);

  useEffect(() => {
    getDeviceSummaryNative().then(setDeviceInfo).catch(() => setDeviceInfo(null));
  }, []);

  const userPosts = posts.filter((p) => p.authorId === currentUser.id);
  const totalLikes = userPosts.reduce((acc, p) => acc + p.likedBy.length, 0);
  const initials = currentUser.name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Perfil</IonTitle>
          <IonButton slot="end" fill="clear" color="light" onClick={onLogout}>
            <IonIcon icon={logOutOutline} slot="start" />
            Sair
          </IonButton>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonCard style={{ margin: '12px', borderRadius: '16px' }}>
          <IonCardContent>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  backgroundColor: currentUser.avatarColor,
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '22px',
                  fontWeight: 800,
                }}
              >
                {initials}
              </div>

              <div>
                <h2 style={{ margin: 0, fontWeight: 800, fontSize: '19px' }}>{currentUser.name}</h2>
                <IonText color="medium" style={{ fontSize: '14px' }}>
                  @{currentUser.username} · {currentUser.course}
                </IonText>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
              <div>
                <strong>{userPosts.length}</strong>{' '}
                <IonText color="medium">publicações</IonText>
              </div>
              <div>
                <strong>{totalLikes}</strong>{' '}
                <IonText color="medium">curtidas recebidas</IonText>
              </div>
            </div>

            {deviceInfo && (
              <div style={{ marginTop: '12px' }}>
                <IonChip color="primary" outline>
                  <IonIcon icon={phonePortraitOutline} />
                  <span>
                    {deviceInfo.model} ({deviceInfo.platform} {deviceInfo.androidVersion})
                  </span>
                </IonChip>
              </div>
            )}
          </IonCardContent>
        </IonCard>

        <div style={{ paddingInline: '16px', paddingTop: '6px' }}>
          <IonText color="medium" style={{ fontWeight: 700, fontSize: '13px' }}>
            MINHAS PUBLICAÇÕES
          </IonText>
        </div>

        {userPosts.length === 0 ? (
          <div className="ion-padding ion-text-center">
            <IonText color="medium">Você ainda não publicou nada.</IonText>
          </div>
        ) : (
          userPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              currentUser={currentUser}
              onToggleLike={onToggleLike}
              onAddComment={onAddComment}
              onShare={(p) =>
                sharePostNative(`Post de ${p.authorName}`, `${p.content}\n\n— @${p.authorUsername}`)
              }
              onDelete={onDeletePost}
            />
          ))
        )}
      </IonContent>
    </IonPage>
  );
};
