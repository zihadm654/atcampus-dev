"use client";

import { IconInnerShadowTop } from "@tabler/icons-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { authClient, signIn } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

function formatLoginMethod(method: string | null) {
  if (!method) {
    return null;
  }

  if (method === "email") {
    return "Email";
  }

  return method
    .split("-")
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}

export default function SignInAuth() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Extract callbackURL from query parameters for post-login redirect
  const searchParams = useSearchParams();
  const rawCallbackUrl = searchParams.get("callbackUrl");

  // Prevent open redirects - only allow same-origin paths
  const callbackURL =
    rawCallbackUrl?.startsWith("/") && !rawCallbackUrl.startsWith("//")
      ? rawCallbackUrl
      : "/dashboard";

  const isInvitation = rawCallbackUrl?.includes("accept-invitation");

  const signUpUrl = rawCallbackUrl
    ? `/sign-up?callbackUrl=${encodeURIComponent(rawCallbackUrl)}`
    : "/sign-up";

  const lastMethod = useMemo(() => authClient.getLastUsedLoginMethod(), []);
  const formattedMethod = formatLoginMethod(lastMethod);
  const hasLastMethod = Boolean(lastMethod);
  const emailIsLast = lastMethod === "email";
  const googleIsLast = lastMethod === "google";
  const emailVariant = emailIsLast || !hasLastMethod ? "default" : "outline";
  const googleVariant = googleIsLast ? "default" : "outline";

  return (
    <div className="container relative hidden h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
      <Link
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "absolute top-4 right-4 md:top-8 md:right-8"
        )}
        href={signUpUrl}
      >
        Sign Up
      </Link>
      <div className="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
        <div className="absolute inset-0 bg-zinc-900" />
        <div className="relative z-20 flex items-center font-medium text-lg">
          <IconInnerShadowTop className="mr-2 h-6 w-6" />
          HagenKit
        </div>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg">
              &ldquo;HagenKit gave us launch-ready auth, billing, and UI in a
              single weekend. Our team shipped features instead of scaffolding
              infrastructure.&rdquo;
            </p>
            <footer className="text-sm">
              — Sarah Mitchell, Principal Product Designer
            </footer>
          </blockquote>
        </div>
      </div>
      <div className="lg:p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="font-semibold text-2xl tracking-tight">
              Sign in to your account
            </h1>
            <p className="text-muted-foreground text-sm">
              Enter your email below to sign in
            </p>
            {isInvitation && (
              <div className="rounded-md bg-blue-50 p-3 text-blue-700 text-sm dark:bg-blue-900/30 dark:text-blue-300">
                Please sign in to accept your invitation.
              </div>
            )}
            {formattedMethod && !isInvitation && (
              <p aria-live="polite" className="text-muted-foreground text-xs">
                Last signed in with {formattedMethod}.
              </p>
            )}
          </div>
          <div className="grid gap-6">
            <Tabs className="w-full" defaultValue="password">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="password">Login</TabsTrigger>
                <TabsTrigger value="magic-link">Magic Link</TabsTrigger>
              </TabsList>
              <TabsContent value="password">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await signIn.email(
                      {
                        email,
                        password,
                        callbackURL,
                        rememberMe,
                      },
                      {
                        onRequest: () => {
                          setLoading(true);
                        },
                        onResponse: () => {
                          setLoading(false);
                        },
                        onError: (ctx) => {
                          setLoading(false);
                          if (
                            ctx.error.message.includes("User not found") ||
                            ctx.error.status === 401
                          ) {
                            toast.error("Account not found", {
                              description:
                                "We couldn't find an account with that email.",
                              action: {
                                label: "Sign Up",
                                onClick: () => router.push("/sign-up"),
                              },
                            });
                          } else {
                            toast.error(ctx.error.message);
                          }
                        },
                      }
                    );
                  }}
                >
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email-password">Email</Label>
                      <Input
                        disabled={loading}
                        id="email-password"
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        required
                        type="email"
                        value={email}
                      />
                    </div>
                    <div className="grid gap-2">
                      <div className="flex items-center">
                        <Label htmlFor="password">Password</Label>
                        <Link
                          className="ml-auto inline-block text-sm underline"
                          href="/forgot-password"
                        >
                          Forgot password?
                        </Link>
                      </div>
                      <Input
                        autoComplete="current-password"
                        disabled={loading}
                        id="password"
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        type="password"
                        value={password}
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        checked={rememberMe}
                        id="remember"
                        onCheckedChange={(checked) =>
                          setRememberMe(checked as boolean)
                        }
                      />
                      <label
                        className="font-medium text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        htmlFor="remember"
                      >
                        Remember me
                      </label>
                    </div>
                    <Button
                      className="w-full justify-center"
                      disabled={loading}
                      type="submit"
                      variant={emailVariant}
                    >
                      {loading && (
                        <Spinner aria-hidden="true" className="mr-2 size-4" />
                      )}
                      <span>Sign in with Password</span>
                      {emailIsLast && (
                        <>
                          <Badge className="ml-2" variant="secondary">
                            Last used
                          </Badge>
                          <span className="sr-only">
                            Last used login method
                          </span>
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </TabsContent>
              <TabsContent value="magic-link">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await signIn.magicLink(
                      {
                        email,
                        callbackURL,
                      },
                      {
                        onRequest: () => {
                          setLoading(true);
                        },
                        onResponse: () => {
                          setLoading(false);
                        },
                        onSuccess: () => {
                          setLoading(false);
                          toast.success("Check your email for the magic link!");
                        },
                        onError: (ctx) => {
                          setLoading(false);
                          toast.error(ctx.error.message);
                        },
                      }
                    );
                  }}
                >
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email-magic">Email</Label>
                      <Input
                        disabled={loading}
                        id="email-magic"
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        required
                        type="email"
                        value={email}
                      />
                    </div>
                    <Button
                      className="w-full justify-center"
                      disabled={loading}
                      type="submit"
                      variant={emailVariant}
                    >
                      {loading && (
                        <Spinner aria-hidden="true" className="mr-2 size-4" />
                      )}
                      <span>Sign in with Magic Link</span>
                      {emailIsLast && (
                        <>
                          <Badge className="ml-2" variant="secondary">
                            Last used
                          </Badge>
                          <span className="sr-only">
                            Last used login method
                          </span>
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </TabsContent>
            </Tabs>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>
            <Button
              className="w-full justify-center"
              disabled={loading}
              onClick={async () => {
                await signIn.social(
                  {
                    provider: "google",
                    callbackURL,
                  },
                  {
                    onRequest: () => {
                      setLoading(true);
                    },
                    onResponse: () => {
                      setLoading(false);
                    },
                  }
                );
              }}
              variant={googleVariant}
            >
              {loading ? (
                <Spinner aria-hidden="true" className="mr-2 size-4" />
              ) : (
                <svg
                  aria-hidden="true"
                  className="mr-2 h-4 w-4"
                  viewBox="0 0 256 262"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622l38.755 30.023l2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"
                    fill="#4285F4"
                  />
                  <path
                    d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055c-34.523 0-63.824-22.773-74.269-54.25l-1.531.13l-40.298 31.187l-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"
                    fill="#34A853"
                  />
                  <path
                    d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82c0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0C79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"
                    fill="#EB4335"
                  />
                </svg>
              )}
              <span>Google</span>
              {googleIsLast && (
                <>
                  <Badge className="ml-2" variant="secondary">
                    Last used
                  </Badge>
                  <span className="sr-only">Last used login method</span>
                </>
              )}
            </Button>
          </div>
          <p className="px-8 text-center text-muted-foreground text-sm">
            By continuing, you agree to our{" "}
            <Link
              className="underline underline-offset-4 hover:text-primary"
              href="/terms"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              className="underline underline-offset-4 hover:text-primary"
              href="/privacy"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
