"use client";

import { authClient } from "@/lib/auth-client";
import { Eye, EyeSlash } from "@gravity-ui/icons";
import {
  Button,
  FieldError,
  Form,
  Input,
  InputGroup,
  Label,
  TextField,
} from "@heroui/react";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

const LoginPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const user = Object.fromEntries(formData.entries());

    const { data, error } = await authClient.signIn.email({
      email: user.email,
      password: user.password,
      callbackURL: "/",
    });

    if (error) {
      toast.error(error.message);
      return;
    }
  };

  // Handle Google login
  const handleGoogleLogin = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center p-4 sm:p-6 my-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-[#29483b] dark:text-white">
            Please Log in
          </h1>
          <p className="text-sm text-default-500 mt-1">
            A few details and you are ready to go.
          </p>
        </div>

        <div className="rounded-2xl border border-default-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 sm:p-8">
          <Form onSubmit={handleLogin} className="flex flex-col gap-4">
            <TextField name="email" type="email" isRequired>
              <Label>Email address</Label>
              <Input placeholder="you@example.com" className="w-full h-10" />
              <FieldError />
            </TextField>

            <TextField
              name="password"
              type="password"
              isRequired
              validate={(value) => {
                if (value.length < 8) return "At least 8 characters required.";
                if (!/[A-Z]/.test(value)) return "Include an uppercase letter.";
                if (!/[a-z]/.test(value)) return "Include a lowercase letter.";
                return null;
              }}
            >
              <Label>Password</Label>
              <InputGroup fullWidth>
                <InputGroup.Input
                  placeholder="At least 8 characters"
                  type={isVisible ? "text" : "password"}
                  className="w-full h-10"
                />
                <InputGroup.Suffix className="pe-0">
                  <Button
                    isIconOnly
                    type="button"
                    size="sm"
                    variant="ghost"
                    aria-label={isVisible ? "Hide password" : "Show password"}
                    onPress={() => setIsVisible((prev) => !prev)}
                  >
                    {isVisible ? (
                      <Eye className="size-4" />
                    ) : (
                      <EyeSlash className="size-4" />
                    )}
                  </Button>
                </InputGroup.Suffix>
              </InputGroup>
              <FieldError />
            </TextField>

            <p className="text-xs text-default-500 -mt-2">
              8+ characters, uppercase and lowercase.
            </p>

            <Button
              type="submit"
              className="w-full h-10 mt-1 bg-[#292929] dark:bg-[#ff684f] text-white rounded-lg"
            >
              Log in
            </Button>

            <div className="flex items-center gap-3 w-full">
              <div className="flex-1 h-px bg-default-200" />
              <span className="text-xs text-default-400">OR</span>
              <div className="flex-1 h-px bg-default-200" />
            </div>

            <Button
              type="button"
              variant="bordered"
              onPress={handleGoogleLogin}
              className="w-full h-10 rounded-lg border border-default-300 dark:border-gray-600 text-sm"
            >
              Continue with <span className="text-[#4285F4]">Google</span>
            </Button>

            <p className="text-center text-sm text-[#29483b] dark:text-gray-300">
              Not registered?{" "}
              <Link
                href="/auth/register"
                className="font-medium dark:text-white"
              >
                Register
              </Link>
            </p>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
