import { GetServerSideProps } from "next";
import { useRouter } from "next/router";

interface PageProps {
  data: string[];
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (
  context
) => {
  try {
    console.log("params:", context.query);
    return { props: { data: [] } };
  } catch (error) {
    return { props: { data: [] } };
  }
};

const BookingPage = () => {
  const router = useRouter();
  return <></>;
};

export default BookingPage;
