import { Page, Wrapper } from "@/shared";
import { Outlet } from "react-router";


function MainLayout() {
  return (
    <Wrapper className="wrapper">
      <Page className="users-page">
        <Outlet />
      </Page>
    </Wrapper>
  );
}

export default MainLayout;