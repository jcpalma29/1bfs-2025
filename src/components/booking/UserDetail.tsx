import { Button, Col, Container, Row } from "react-bootstrap";
import { SetStateAction, useState } from "react";
import { FormStep } from "@/data/types/Booking";
import { Image } from "react-bootstrap";
import { PUBLIC_FILE_URL } from "@/config/env";
import { AuthModel } from "../models/AuthModel";
import { robotoCondensedBold } from "@/utils/Fonts";
import { LoadingSpinner } from "../LoadingSpinner";
import { useAlerts } from "../alerts/useAlerts";
import { actions } from "@/redux/AuthRedux";
import { useDispatch } from "react-redux";
import { AxiosError } from "axios";
import { AuthLogin } from "@/redux/axiosCrud";

interface ComponentProps {
  setCurrentStep: (value: SetStateAction<FormStep>) => void;
  productItems: number;
  setAuthToken: (token: string) => void;
  auth: AuthModel;
}

const UserDetail = ({
  setCurrentStep,
  productItems,
  setAuthToken,
  auth,
}: ComponentProps) => {
  const { pushError } = useAlerts();
  const dispatch = useDispatch();
  const { token, user } = auth;
  const [isLoading, setIsLoading] = useState(false);

  const onPressContinue = async () => {
    try {
      const { data, status } = await AuthLogin(user.email);
      if (status === 202) {
        setCurrentStep(FormStep.CONFIRM);
        setAuthToken(token);
      } else {
        dispatch(actions.login(data.token));
      }
    } catch (e: any) {
      const responseError: AxiosError<unknown> = e;
      if (responseError.response?.status) {
        pushError(e);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container fluid className="px-0">
      <Row className="gy-3">
        <Col>
          <Container fluid className="pb-3">
            <Row>
              <Col
                xs={12}
                sm={8}
                className="offset-xs-4 offset-md-2 text-center py-5"
              >
                {user?.photo ? (
                  <Image
                    alt={user.firstName}
                    src={`${PUBLIC_FILE_URL}/${user?.photo?.slug}`}
                    className="user-profile-pic"
                  />
                ) : (
                  <Col className="user-profile-pic d-inline-grid">
                    <h1>{user?.avatarCode}</h1>
                  </Col>
                )}
              </Col>
            </Row>
            <Row>
              <Col
                xs={12}
                sm={8}
                className="offset-xs-4 offset-md-2 text-center pb-3"
              >
                <h4 className={`${robotoCondensedBold.className}`}>
                  {`${user?.firstName} ${user?.lastName}`}
                </h4>
              </Col>
            </Row>
            <Row>
              <Col
                xs={12}
                sm={8}
                className="offset-xs-4 offset-md-2 text-center"
              >
                <Button
                  size="lg"
                  className="btn-action px-5"
                  disabled={productItems === 0}
                  onClick={onPressContinue}
                >
                  <LoadingSpinner loading={isLoading} spinnerOnly />
                  Continue
                </Button>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  );
};

export default UserDetail;
