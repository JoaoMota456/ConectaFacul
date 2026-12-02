import React, { useState } from 'react';
import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { addCircleOutline, homeOutline, personOutline } from 'ionicons/icons';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import './theme/variables.css';

import { Post, User } from './models/Post';
import {
  addCommentToPost,
  createPost,
  deletePost,
  getCurrentUser,
  getPosts,
  logoutUser,
  toggleLikePost,
} from './services/storageService';
import { Login } from './pages/Login';
import { Feed } from './pages/Feed';
import { NewPost } from './pages/NewPost';
import { Profile } from './pages/Profile';

setupIonicReact();

export const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => getCurrentUser());
  const [posts, setPosts] = useState<Post[]>(() => getPosts());

  if (!currentUser) {
    return (
      <IonApp>
        <Login onLogin={(user) => setCurrentUser(user)} />
      </IonApp>
    );
  }

  const handleCreatePost = (content: string) => {
    setPosts(createPost(currentUser, content));
  };

  const handleToggleLike = (postId: string) => {
    setPosts(toggleLikePost(postId, currentUser.id));
  };

  const handleAddComment = (postId: string, text: string) => {
    setPosts(addCommentToPost(postId, currentUser, text));
  };

  const handleDeletePost = (postId: string) => {
    setPosts(deletePost(postId));
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
  };

  return (
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route exact path="/feed">
              <Feed
                currentUser={currentUser}
                posts={posts}
                onToggleLike={handleToggleLike}
                onAddComment={handleAddComment}
                onDeletePost={handleDeletePost}
                onRefresh={() => setPosts(getPosts())}
              />
            </Route>
            <Route exact path="/new-post">
              <NewPost onCreatePost={handleCreatePost} />
            </Route>
            <Route exact path="/profile">
              <Profile
                currentUser={currentUser}
                posts={posts}
                onToggleLike={handleToggleLike}
                onAddComment={handleAddComment}
                onDeletePost={handleDeletePost}
                onLogout={handleLogout}
              />
            </Route>
            <Route exact path="/">
              <Redirect to="/feed" />
            </Route>
          </IonRouterOutlet>

          <IonTabBar slot="bottom">
            <IonTabButton tab="feed" href="/feed">
              <IonIcon aria-hidden="true" icon={homeOutline} />
              <IonLabel>Feed</IonLabel>
            </IonTabButton>
            <IonTabButton tab="new-post" href="/new-post">
              <IonIcon aria-hidden="true" icon={addCircleOutline} />
              <IonLabel>Publicar</IonLabel>
            </IonTabButton>
            <IonTabButton tab="profile" href="/profile">
              <IonIcon aria-hidden="true" icon={personOutline} />
              <IonLabel>Perfil</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
