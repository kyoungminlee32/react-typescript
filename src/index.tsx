import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // react-router-dom 추가
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

import './assets/css/reset.css';
import './assets/css/variables.css';
import './assets/css/variablesDark.css';
import './assets/css/base.css';

import './assets/css/layout.css';

// import './assets/css/swiper.css';

// import './assets/css/title.css';
// import './assets/css/ico.css';
// import './assets/css/table.css';
// import './assets/css/list.css';
// import './assets/css/card.css';

// import './assets/css/form.css';

// import './assets/css/tabs.css';
// import './assets/css/banner.css';

// import './assets/css/popup.css';

// import './assets/css/util.css';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    {/* 💡 basename 설정을 추가하여 레포지토리 경로를 기본값으로 잡습니다 */}
    <BrowserRouter basename='/react-typescript'>
      {/* 전체 앱을 BrowserRouter로 감싸줍니다 */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
