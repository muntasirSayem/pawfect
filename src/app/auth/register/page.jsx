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

const RegisterPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const user = Object.fromEntries(formData.entries());

    // Check whether both passwords match
    if (user.password !== user.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    const { data, error } = await authClient.signUp.email({
      name: user.name,
      email: user.email,
      password: user.password,
      image: user.image,
      callbackURL: "/",
    });

    console.log(data, error);

    if (error) {
      toast.error(error.message);
      return;
    }

    window.location.href = "/";
  };

  // Handle Google registration
  const handleGoogleRegister = async () => {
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
            Create your account
          </h1>
          <p className="text-sm text-default-500 mt-1">
            A few details and you are ready to go.
          </p>
        </div>

        <div className="rounded-2xl border border-default-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 sm:p-8">
          <Form onSubmit={handleRegister} className="flex flex-col gap-4">
            <TextField
              name="name"
              isRequired
              validate={(value) =>
                value.trim().length < 3
                  ? "Name must be at least 3 characters."
                  : null
              }
            >
              <Label>Full name</Label>
              <Input placeholder="Your full name" className="w-full h-10" />
              <FieldError />
            </TextField>

            <TextField name="email" type="email" isRequired>
              <Label>Email address</Label>
              <Input placeholder="you@example.com" className="w-full h-10" />
              <FieldError />
            </TextField>

            <TextField name="image" type="url">
              <Label>Photo URL</Label>
              <Input placeholder="https://..." className="w-full h-10" />
              <FieldError />
            </TextField>

            {/* Password field */}
            <TextField
              name="password"
              type="password"
              isRequired
              validate={(value) => {
                if (value.length < 6) return "At least 6 characters required.";
                if (!/[A-Z]/.test(value)) return "Include an uppercase letter.";
                if (!/[a-z]/.test(value)) return "Include a lowercase letter.";
                return null;
              }}
            >
              <Label>Password</Label>
              <InputGroup fullWidth>
                <InputGroup.Input
                  placeholder="At least 6 characters"
                  type={isVisible ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
              6+ characters, uppercase and lowercase.
            </p>

            {/* Confirm Password field */}
            <TextField
              name="confirmPassword"
              type="password"
              isRequired
              validate={(value) => {
                if (value.length < 6) return "At least 6 characters required.";
                if (value !== password) return "Passwords do not match.";
                return null;
              }}
            >
              <Label>Confirm Password</Label>
              <InputGroup fullWidth>
                <InputGroup.Input
                  placeholder="Re-enter your password"
                  type={isConfirmVisible ? "text" : "password"}
                  className="w-full h-10"
                />
                <InputGroup.Suffix className="pe-0">
                  <Button
                    isIconOnly
                    type="button"
                    size="sm"
                    variant="ghost"
                    aria-label={
                      isConfirmVisible ? "Hide password" : "Show password"
                    }
                    onPress={() => setIsConfirmVisible((prev) => !prev)}
                  >
                    {isConfirmVisible ? (
                      <Eye className="size-4" />
                    ) : (
                      <EyeSlash className="size-4" />
                    )}
                  </Button>
                </InputGroup.Suffix>
              </InputGroup>
              <FieldError />
            </TextField>

            <Button
              type="submit"
              className="w-full h-10 mt-1 bg-[#292929] dark:bg-[#ff684f] text-white rounded-lg"
            >
              Create account
            </Button>

            <div className="flex items-center gap-3 w-full">
              <div className="flex-1 h-px bg-default-200" />
              <span className="text-xs text-default-400">OR</span>
              <div className="flex-1 h-px bg-default-200" />
            </div>

            <Button
              type="button"
              variant="bordered"
              onPress={handleGoogleRegister}
              className="w-full h-10 rounded-lg border border-default-300 dark:border-gray-600 text-sm"
            >
              Continue with <span className="text-[#4285F4]">Google</span>
            </Button>

            <p className="text-center text-sm text-[#29483b] dark:text-gray-300">
              Already registered?{" "}
              <Link href="/auth/login" className="font-medium dark:text-white">
                Log in
              </Link>
            </p>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
