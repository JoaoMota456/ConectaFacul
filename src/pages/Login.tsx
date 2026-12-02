import React, { useState } from 'react';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonInput,
  IonPage,
  IonText,
} from '@ionic/react';
import { User } from '../models/Post';
import { loginUser } from '../services/storageService';

interface LoginProps {
  onLogin: (user: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [course, setCourse] = useState('Ciência da Computação');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !username.trim()) {
      setError('Preencha seu nome e usuário para entrar.');
      return;
    }
    const user = loginUser(name, username, course);
    onLogin(user);
  };

  return (
    <IonPage>
      <IonContent className="ion-padding">
        <div
          style={{
            minHeight: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            maxWidth: '420px',
            margin: '0 auto',
          }}
        >
          <IonCard style={{ borderRadius: '16px' }}>
            <IonCardHeader>
              <IonCardSubtitle color="primary">Rede Social Acadêmica</IonCardSubtitle>
              <IonCardTitle style={{ fontSize: '24px', fontWeight: 800 }}>ConectaFacul</IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <p style={{ marginBottom: '16px', color: 'var(--ion-color-medium)' }}>
                Entre com seu perfil de estudante para publicar, curtir e comentar no feed.
              </p>

              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '12px' }}>
                  <IonInput
                    fill="outline"
                    label="Nome completo"
                    labelPlacement="floating"
                    value={name}
                    placeholder="Ex: João Pedro"
                    onIonInput={(e) => setName(String(e.detail.value ?? ''))}
                  />
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <IonInput
                    fill="outline"
                    label="Usuário"
                    labelPlacement="floating"
                    value={username}
                    placeholder="Ex: joaopedro"
                    onIonInput={(e) => setUsername(String(e.detail.value ?? ''))}
                  />
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <IonInput
                    fill="outline"
                    label="Curso"
                    labelPlacement="floating"
                    value={course}
                    placeholder="Ex: Sistemas de Informação"
                    onIonInput={(e) => setCourse(String(e.detail.value ?? ''))}
                  />
                </div>

                {error && (
                  <IonText color="danger" style={{ display: 'block', marginBottom: '12px', fontSize: '13px' }}>
                    {error}
                  </IonText>
                )}

                <IonButton expand="block" type="submit" style={{ fontWeight: 700 }}>
                  Entrar na rede
                </IonButton>
              </form>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};
