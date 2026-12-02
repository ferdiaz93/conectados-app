import { useRouter } from "expo-router";

import { useForgotPasswordMutation } from "@/api/auth/auth-query";
import { ForgotPasswordForm } from "@/components/organisms/auth/forgot-password-form";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const forgotPasswordMutation = useForgotPasswordMutation();

  function handleBack() {
    router.back();
  }

  function handleSuccessContinue(email: string) {
    router.push({
      pathname: "/auth/verify-reset-code",
      params: { email },
    } as never);
  }

  return (
    <ForgotPasswordForm
      forgotPasswordMutation={forgotPasswordMutation}
      onBack={handleBack}
      onSuccessContinue={handleSuccessContinue}
    />
  );
}
