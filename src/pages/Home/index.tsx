import styled from 'styled-components';

import { Footer, Link } from '../../components';

const Page = styled.div`
  width: 100vw;
  height: 100vh;
  padding: 20px 24px;
  background-color: ${({ theme }) => theme.palette.bg};

  > h1 {
    font-style: normal;
    font-size: 48px;
    font-weight: 400;
    color: ${({ theme }) => theme.palette.default};
    padding-bottom: 8px;
  }
`;

const Body = styled.div`
  margin-top: 12px;
  max-width: 800px;
  color: ${({ theme }) => theme.palette.default};
`;

export function HomePage() {
  return (
  <Page>
    <h1>Nathan Chau</h1>
    <Body>Software Engineer</Body>
    <Body>Currently building the next generation of CRM @&nbsp;<Link href="https://lightfield.com/" target="_blank" className="colored-text">Lightfield</Link></Body>
    <Footer />
  </Page>
  )
}
