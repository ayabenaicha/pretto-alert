import Navbar from "@/components/Navbar/Navbar";
import NavbarSpacer from "@/components/Layout/NavbarSpacer";
import PageWrapper from "@/components/Layout/PageWrapper";
import PageContainer from "@/components/Layout/PageContainer";
import AlertFormScreen from "@/screens/AlertFormScreen/AlertFormScreen";

export default function App() {
  return (
    <>
      <Navbar />
      <NavbarSpacer />

      <PageWrapper>
        <PageContainer>
          <AlertFormScreen />
        </PageContainer>
      </PageWrapper>
    </>
  );
}
