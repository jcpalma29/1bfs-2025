import fetchPlus from "../middleware/FetchPlus";
import { AuthModel } from "../types/Auth";

const SignUpCustomer = async (formValue: any): Promise<AuthModel> => {
  try {
    const res = await fetchPlus("/auth/sign-up", {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      method: "POST",
      body: formValue,
    });
    const data = res.json();

    console.log("respay", res);
    console.log("datapay", data);
    return Promise.resolve(data);
  } catch (error) {
    console.log("error", error)
    return Promise.reject({});
  }
};

export { SignUpCustomer };