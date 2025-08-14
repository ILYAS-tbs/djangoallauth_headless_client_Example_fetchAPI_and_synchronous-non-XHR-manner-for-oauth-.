"use client";

import { getCSRFToken } from "@/app/lib/get_csrftoken";
import { http_client, SignupPayload } from "@/app/lib/http_client";
import { error } from "console";
import { useEffect, useState } from "react";

export default function EndpointTester() {
  const [csrfToken, setCSRFToken] = useState("");

  // ! each POST/PUT/DELETE django sends "set-cookies" and update the csrf cookie
  const refreshCsrfToken = () => setCSRFToken(getCSRFToken()!);

  useEffect(() => {
    async function seed() {
      await fetch(
        "http://127.0.0.1:8000/user-auth/_allauth/browser/v1/auth/session",
        {
          method: "GET",
          credentials: "include",
        }
      );
      // csrf refresh
      refreshCsrfToken();
    }

    seed();
  }, []);

  const payload: SignupPayload = {
    email: "lin8@gmail.com",
    phone: "++123456789",
    username: "lin8",
    password: "Alohomora!",
  };

  const handleSignUp = async () => {
    //! PROBLEM SOLVED : using "csrfState" has somedelay in setState .
    const latestToken = getCSRFToken()!; //!: the absolute latest token
    refreshCsrfToken(); //! has a delay to refresh it , can cause errors using csrfState immediately

    const res = await http_client.signup(payload, latestToken);

    //? : Errors
    if (!res.ok) {
      if (res.error) {
        // Network error
        console.log("Nework error" + res.error);
      } else if (res.data) {
        // server error : like 400 , 422
        if (res.status == 409) {
          console.error(
            "Conflict (409) there is already an associated user (application/session_id)"
          );
        }
        console.log("Server Validation Error" + res.data);
      } else {
        // falling back
        console.log("Something Went Wrong");
      }
      return;
    }
    //! Success
    console.log("signup successful :");
    console.log(res.data);
  };

  const handleLogout = async () => {
    //! PROBLEM SOLVED : using "csrfState" has somedelay in setState .
    const latestToken = getCSRFToken()!; //!: the absolute latest token
    refreshCsrfToken(); //! has a delay to refresh it , can cause errors using csrfState immediately

    const res = await http_client.logout(latestToken);
  };
  return (
    <div className="endpointer-tester-container">
      <button
        onClick={handleSignUp}
        className="m-4 bg-blue-800 px-4 py-2 rounded-full font-bold"
      >
        SignUp
      </button>
      <button
        onClick={handleLogout}
        className="m-4 bg-red-800 px-4 py-2 rounded-full font-bold"
      >
        Logout
      </button>
    </div>
  );
}
