import { Button, Col, Container, Row, Spinner } from "react-bootstrap";
import { SetStateAction, useCallback, useState } from "react";
import { FormStep } from "@/data/types/Booking";
import { Image } from "react-bootstrap";
import { PUBLIC_FILE_URL } from "@/config/env";
import { AuthModel } from "../models/AuthModel";
import { robotoCondensed, robotoCondensedBold } from "@/utils/Fonts";
import { useAlerts } from "../alerts/useAlerts";
import { actions } from "@/redux/AuthRedux";
import { AxiosError } from "axios";
import { AuthLogin } from "@/redux/axiosCrud";
import { useAppDispatch } from "@/setup/redux/Store";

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
  const dispatch = useAppDispatch();
  const { token, user } = auth;
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingSignOut] = useState(false);

  const onPressContinue = async () => {
    try {
      setIsLoading(true);
      const { data, status } = await AuthLogin(user.email);
      if (status === 202) {
        setCurrentStep(FormStep.CONFIRM);
        setAuthToken(token);
      } else {
        dispatch(actions.login(data.token));
      }
      setIsLoading(false);
    } catch (e: any) {
      const responseError: AxiosError<unknown> = e;
      if (responseError.response?.status) {
        pushError(e);
      }
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = useCallback(() => {
    dispatch(actions.logout());
  }, [dispatch]);

  return (
    <Container fluid className="pb-3">
      <Row className="gy-4 pt-4">
        <Col xs={12} sm={8} className="mx-auto text-center">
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
        <Col xs={12} sm={8} className="mx-auto text-center">
          <h4 className={`${robotoCondensedBold.className}`}>
            {`${user?.firstName} ${user?.lastName}`}
          </h4>
        </Col>
      </Row>
      <Row className="py-5">
        <Col xs={12} sm={8} className="mx-auto text-center">
          <Button
            size="lg"
            className="nav-booking mw-220px px-5"
            disabled={productItems === 0 || isLoading || isLoadingSignOut}
            onClick={onPressContinue}
          >
            {isLoading && (
              <Spinner
                className="me-2"
                animation="grow"
                size="sm"
                variant="primary"
              />
            )}
            <span className={`${robotoCondensedBold.className} fs-5`}>
              CONTINUE
            </span>
          </Button>
        </Col>
      </Row>
      <Row>
        <Col className="text-center">
          <h4 className={`${robotoCondensed.className}`}>
            NOT YOU?
            <span
              className={`ms-2 cursor-pointer justirfy-content-center ${robotoCondensedBold.className}`}
              onClick={handleLogout}
            >
              SIGN OUT
            </span>
          </h4>
        </Col>
      </Row>
    </Container>
  );
};

export default UserDetail;
