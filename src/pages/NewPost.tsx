import React, { useState } from 'react';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonPage,
  IonText,
  IonTextarea,
  IonTitle,
  IonToast,
  IonToolbar,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { showToastNative } from '../services/nativeBridge';

interface NewPostProps {
  onCreatePost: (content: string) => void;
}

export const NewPost: React.FC<NewPostProps> = ({ onCreatePost }) => {
  const [content, setContent] = useState('');
  const [toastOpen, setToastOpen] = useState(false);
  const history = useHistory();

  const handlePublish = async () => {
    if (!content.trim()) return;
    onCreatePost(content);
    setContent('');
    await showToastNative('Publicação enviada!');
    setToastOpen(true);
    history.push('/feed');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Nova Publicação</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard style={{ borderRadius: '14px', marginInline: 0 }}>
          <IonCardContent>
            <IonTextarea
              label="O que está acontecendo na faculdade?"
              labelPlacement="stacked"
              placeholder="Compartilhe uma dúvida, aviso ou novidade com sua turma..."
              rows={6}
              maxlength={280}
              counter
              value={content}
              onIonInput={(e) => setContent(String(e.detail.value ?? ''))}
            />

            <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <IonText color="medium" style={{ fontSize: '12px' }}>
                Máximo de 280 caracteres
              </IonText>
              <IonButton onClick={handlePublish} disabled={!content.trim()}>
                Publicar
              </IonButton>
            </div>
          </IonCardContent>
        </IonCard>

        <IonToast
          isOpen={toastOpen}
          message="Publicado no feed!"
          duration={1800}
          onDidDismiss={() => setToastOpen(false)}
        />
      </IonContent>
    </IonPage>
  );
};
