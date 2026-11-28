
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    authSchema,
    type authFormData
} from "./auth.schema";

import "../../app/globals.css"
import "../../style/auth.css";
import axiosInstance from "apps/web/app/utilities/axios";

export default function SignUp() {

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<authFormData>({
        resolver: zodResolver(authSchema),

        defaultValues: {
            businessName: "",
            contactPerson: "",
            phone: "",
            category: "",
            creditLimit: 0,
            openingBalance: 0,
        }
    });

    const onSubmit = async (data: authFormData) => {

        const payload = {
            businessName: data.businessName,
            contactPerson: data.contactPerson,
            phone: data.phone,
            category: data.category,
            creditLimitPaise: Math.round(data.creditLimit * 100),
            openingBalancePaise: Math.round(data.openingBalance * 100),
        };

        // console.log("Tenant Registration Payload:", payload);

        const responce = await axiosInstance.post("/api/tenant/register", payload)

        // TODO: Connect tenant registration API here.
        console.log("responce ===> ", responce)
    };

    return (
        <main className="signup-page">

            {/* LEFT BRANDING PANEL */}

            <section className="signup-brand-panel">

                <h2 className="text-xl font-bold text-red-500">
                    GASFlow
                </h2>

                {/* Decorative Elements */}

                <div className="signup-circle circle-one" />
                <div className="signup-circle circle-two" />
                <div className="signup-circle circle-three" />
                <div className="signup-circle circle-four" />

                <div className="signup-line line-one" />
                <div className="signup-line line-two" />

                <div className="signup-brand-content">

                    <p className="mb-4 text-xs tracking-[3px] text-white/70">
                        ENTERPRISE OPERATIONS
                    </p>

                    <h1 className="max-w-sm text-3xl font-semibold leading-tight">
                        One workspace for every
                        cylinder, customer and
                        delivery.
                    </h1>

                    <p className="mt-6 text-xs tracking-wide text-white/80">
                        ♧ &nbsp; Secure platform administration
                    </p>

                </div>

            </section>


            {/* RIGHT REGISTRATION PANEL */}

            <section className="signup-form-panel">

                <h2 className="font-semibold text-brand">
                    GASFlow
                </h2>

                <div className="signup-form-content">

                    {/* Heading */}

                    <div className="mb-7 text-center">

                        <div className="signup-lock-icon">
                            ♙
                        </div>

                        <h1 className="text-xl font-semibold">
                            Register New Tenant
                        </h1>

                        <p className="mt-2 text-xs leading-5 text-text-secondary">
                            Create a new agency workspace
                            on GASFlow.
                        </p>

                    </div>


                    {/* Registration Form */}

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4"
                        noValidate
                    >

                        {/* Business Name */}

                        <div>
                            <label className="signup-label">
                                Business Name
                            </label>

                            <input
                                {...register("businessName")}
                                placeholder="Enter business name"
                                className={`gf-input ${errors.businessName ? "gf-input-error" : ""}`}
                            />

                            <p className="gf-error-text">
                                {errors.businessName?.message}
                            </p>
                        </div>


                        {/* Contact Person */}

                        <div>
                            <label className="signup-label">
                                Contact Person
                            </label>

                            <input
                                {...register("contactPerson")}
                                placeholder="Enter contact person name"
                                className={`gf-input ${errors.contactPerson ? "gf-input-error" : ""}`}
                            />

                            <p className="gf-error-text">
                                {errors.contactPerson?.message}
                            </p>
                        </div>


                        {/* Phone */}

                        <div>
                            <label className="signup-label">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                maxLength={10}
                                {...register("phone")}
                                placeholder="9876543210"
                                className={`gf-input ${errors.phone ? "gf-input-error" : ""}`}
                            />

                            <p className="gf-error-text">
                                {errors.phone?.message}
                            </p>
                        </div>


                        {/* Category */}

                        <div>
                            <label className="signup-label">
                                Business Category
                            </label>

                            <input
                                {...register("category")}
                                placeholder="e.g. restaurant"
                                className={`gf-input ${errors.category ? "gf-input-error" : ""}`}
                            />

                            <p className="gf-error-text">
                                {errors.category?.message}
                            </p>
                        </div>


                        {/* Credit Limit */}

                        <div>
                            <label className="signup-label">
                                Credit Limit (₹)
                            </label>

                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                {...register("creditLimit", {
                                    valueAsNumber: true
                                })}
                                placeholder="5000"
                                className={`gf-input ${errors.creditLimit ? "gf-input-error" : ""}`}
                            />

                            <p className="gf-error-text">
                                {errors.creditLimit?.message}
                            </p>
                        </div>


                        {/* Opening Balance */}

                        <div>
                            <label className="signup-label">
                                Opening Balance (₹)
                            </label>

                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                {...register("openingBalance", {
                                    valueAsNumber: true
                                })}
                                placeholder="0"
                                className={`gf-input ${errors.openingBalance ? "gf-input-error" : ""}`}
                            />

                            <p className="gf-error-text">
                                {errors.openingBalance?.message}
                            </p>
                        </div>


                        {/* Submit */}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="gf-button w-full mt-2 border-b-emerald-900"
                        >
                            {isSubmitting
                                ? "Registering..."
                                : "Register Tenant →"}
                        </button>

                    </form>

                    <p className="mt-5 text-center text-xs text-text-secondary">
                        ♧ &nbsp; Authorized application owner access only.
                    </p>

                </div>


                {/* Footer */}

                <footer className="text-center text-xs text-text-secondary">
                    © 2026 GASFlow · Secure workspace administration
                </footer>

            </section>

        </main>
    );
}
