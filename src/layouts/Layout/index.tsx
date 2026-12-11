import { useLocation } from 'react-router-dom';
import styled from '@emotion/styled';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';
import Footer from '../../components/Footer';
import Button from '../../components/Button/scrollToButton';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;
const Content = styled.div`
  display: flex;
  flex-direction: row;
  @media (max-width: 768px) {
    flex-direction: column;
    flex: 1;
  }
`;
const Main = styled.main`
  flex: 1;
  min-height: calc(100vh - 17rem);
  padding: 2rem 2rem 13rem;
  font-size: 1.6rem;
  margin-top: 11rem;
  @media (max-width: 768px) {
    min-height: auto;
  }
`;

interface Props {
  children: React.ReactNode;
}

const Layout = (props: Props) => {
  const location = useLocation();
  // 헤더,사이드바 없는 페이지 경로 설정
  const hiddenPaths = [
    '/Worklist',
    '/Worklist_asis',
    '/prototype/A-type/html/A-type',
    '/prototype/A-type/html/A-type-2',
    '/prototype/B-type/html/B-type',
    '/pages/Worklist/GuideList',
    '/pages/Nomade/Pages/Main',
    '/prototype/sample/SubPageGuide',
    '/prototype/sample/PopupGuide',
    '/prototype/sample/LayerGuide',
    '/prototype/sample/AlertGuide',
    '/prototype/sample/CompletePageGuide',
    '/prototype/sample/TermsAgreementGuide',
    '/prototype/sample/AgreeGuide',
    '/prototype/sample/TermsAgreeAllGuide',
    '/prototype/sample/SelectionGuide',
    '/prototype/sample/AlertListGuide',
    '/prototype/sample/ShareGuide',
    '/pages/Nomade/Pages/PageLayout',
    '/pages/Nomade/Popup/FullPopup',
  ];
  const isHiddenPage = hiddenPaths.includes(location.pathname);
  return (
    <Container>
      {/* 헤더 */}
      {/* Worklist가 아닐 때만 헤더 표시 */}
      {!isHiddenPage && <Header />}
      <Content>
        {/* 사이드바 */}
        {/* Worklist가 아닐 때만 사이드바 표시 */}
        {!isHiddenPage && <Sidebar />}
        {isHiddenPage ? <>{props.children}</> : <Main>{props.children}</Main>}
        <Button label='탑버튼' />
      </Content>
      {/* 푸터 */}
      {!isHiddenPage && <Footer />}
    </Container>
  );
};

export default Layout;
