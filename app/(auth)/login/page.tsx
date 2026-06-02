"use client";

import { useForm } from "react-hook-form";
import { signIn } from "next-auth/react";
import Image from "next/image";

export default function LoginPage() {
  const { register, handleSubmit } = useForm();


const onSubmit = async (data: any) => {
  const result = await signIn("credentials", {
    email: data.email,
    password: data.password,
    redirect: true,        // o false si quieres manejarlo tú
    callbackUrl: "/calendario",   // a dónde ir tras login OK
  });

  console.log("SignIn result:", result);
};


  return (
    <div className="min-h-screen flex items-center justify-center">
      {/* TARJETA LOGIN */}
      <div className="w-full max-w-md bg-white rounded-lg shadow">

        {/* CABECERA: IMAGEN CENTRADA */}
  {/*      <div className="flex items-center justify-center border-b">
          <div className="w-[80vw] min-w-[120px]">
            <Image
              src="/login_header.png"
              alt="IronPulse"
              width={400}
              height={200}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
        </div>*/}

        {/* FORMULARIO */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-6 space-y-4 text-center">
          <div className="flex items-center justify-center">
          <input
            {...register("email")}
            placeholder="Email"
            className="border p-2 w-full rounded"
          />
            </div>
          <div className="flex items-center justify-center">

          <input
            {...register("password")}
            type="password"
            placeholder="Password"
            className="border p-2 w-full rounded"
          />
          </div>
          <div className="flex items-center justify-center">

          <button
            type="submit"
            className="bg-black text-white py-2 w-full rounded hover:bg-gray-800 transition"
          >
            Entrar
          </button>
 </div>
        </form>
      </div>
    </div>
  );
}
