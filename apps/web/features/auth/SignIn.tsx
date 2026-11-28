
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    authSchema,
    type authFormData
} from "./auth.schema";

import "../../style/auth.css";
import axiosInstance from "apps/web/app/utilities/axios";

export default function SignIn() {

    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<authFormData>({
        resolver: zodResolver(authSchema),
    });

    const onSubmit = async (data: authFormData) => {

        const payload = {
            email: data.email,
            password: data.password,
        };

        // console.log("Sign In Payload:", payload);
        
        // TODO: Connect login API
        
        const response = await axiosInstance.post("/api/auth/login", payload);

        console.log("response ===> ", response);

    };

    return (
        <main className="auth-layout max-w-[40%] mx-auto ">

            {/* LEFT BRANDING PANEL */}

            <section className="auth-brand-panel">

                <h2 className="text-xl font-bold">
                    GASFlow
                </h2>

                <div className="auth-circle auth-circle-1" />
                <div className="auth-circle auth-circle-2" />
                <div className="auth-circle auth-circle-3" />

                <div className="absolute bottom-6 z-10">

                    <p className="mb-4 text-xs tracking-[3px] text-white/70">
                        ENTERPRISE OPERATIONS
                    </p>

                    {/* <h1 className="max-w-sm text-3xl font-semibold leading-tight">
                        One workspace for every
                        cylinder, customer and
                        delivery.
                    </h1> */}

                    <p className="mt-6 text-xs text-white/80">
                        Secure platform administration
                    </p>

                </div>

            </section>


            {/* RIGHT SIGN IN PANEL */}

            <section className="auth-form-panel">

                <div className="auth-form-content">

                    <div className="mb-7 text-center">

                        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-brand-light text-brand">
                            🔒
                        </div>

                        <h1 className="text-xl font-semibold">
                            Sign in to GASFlow
                        </h1>

                        <p className="mt-3 text-xs leading-5 text-text-secondary">
                            Use your application owner account
                            to access GASFlow administration.
                        </p>

                    </div>


                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5"
                        noValidate
                    >

                        {/* EMAIL */}

                        <div>

                            <label className="mb-2 block text-xs font-medium">
                                Email Address
                            </label>

                            <input
                                type="email"
                                {...register("email")}
                                placeholder="you@company.com"
                                className={`gf-input ${errors.email ? "gf-input-error" : ""}`}
                            />

                            <p className="gf-error-text">
                                {errors.email?.message}
                            </p>

                        </div>


                        {/* PASSWORD */}

                        <div>

                            <label className="mb-2 block text-xs font-medium">
                                Password
                            </label>

                            <div className="relative">

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    required
                                    className="gf-input pr-16"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-text-secondary"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>

                            </div>

                        </div>


                        {/* REMEMBER ME */}

                        <div className="flex items-center justify-between text-xs">

                            <label className="flex items-center gap-2">
                                <input type="checkbox" />
                                Remember me
                            </label>

                            <button
                                type="button"
                                className="font-medium text-brand"
                            >
                                Forgot password?
                            </button>

                        </div>


                        {/* SUBMIT */}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="gf-button w-full"
                        >
                            {isSubmitting
                                ? "Signing in..."
                                : "Sign In →"}
                        </button>

                    </form>


                    <p className="mt-5 text-center text-xs text-text-secondary">
                        🔒 Your session is protected with
                        enterprise-grade security.
                    </p>

                </div>


                <footer className="text-center text-xs text-text-secondary">
                    © 2026 GASFlow · Secure workspace access
                </footer>

            </section>

        </main>
    );
}
