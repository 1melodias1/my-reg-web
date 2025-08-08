"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import styles from "./page.module.scss";
import {
  ExclamationTriangleIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/outline";

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const [usernameError, setUsernameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [policyError, setPolicyError] = useState("");

  const usernameTimeout = useRef<NodeJS.Timeout | null>(null);
  const emailTimeout = useRef<NodeJS.Timeout | null>(null);
  const passwordTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleUsernameValidation = (value: string) => {
    if (value.trim() === "") return setUsernameError("Username is required");
    if (/[а-яА-ЯЁё]/.test(value)) return setUsernameError("Only English characters allowed");
    if (value.length < 4) return setUsernameError("Username must be at least 4 characters");
    setUsernameError("");
  };

  const handleEmailValidation = (value: string) => {
    if (value.trim() === "") return setEmailError("Email is required");
    if (/[а-яА-ЯЁё]/.test(value)) return setEmailError("Only English characters allowed");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return setEmailError("Enter a valid email");
    setEmailError("");
  };

  const handlePasswordValidation = (value: string) => {
    if (value.trim() === "") return setPasswordError("Password is required");
    if (value.length < 8) return setPasswordError("Password must be at least 8 characters");
    if (!/[A-Z]/.test(value)) return setPasswordError("Must include an uppercase letter");
    if (!/\d/.test(value)) return setPasswordError("Must include a number");
    if (!/[!@#$%^&*(),.?":{}|<>_\-+=~`[\]\\;/]/.test(value)) return setPasswordError("Must include a symbol");
    setPasswordError("");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    handleUsernameValidation(username);
    handleEmailValidation(email);
    handlePasswordValidation(password);
    setPolicyError("");

    if (!agreed) setPolicyError("You must agree to the terms");

    const isValid = !usernameError && !emailError && !passwordError && agreed;
    if (!isValid) return;

    setIsSubmitting(true);
    setApiError(false);

    try {
      const response = await fetch("https://reqres.in/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Account created successfully!");
        console.log("Server response:", data);
      } else {
        setApiError(true);
      }
    } catch {
      setApiError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const usernameTimer = usernameTimeout.current;
    const emailTimer = emailTimeout.current;
    const passwordTimer = passwordTimeout.current;

    return () => {
      if (usernameTimer) clearTimeout(usernameTimer);
      if (emailTimer) clearTimeout(emailTimer);
      if (passwordTimer) clearTimeout(passwordTimer);
    };
  }, []);

  return (
    <div className={styles.page}>
      <main className={`${styles.main} ${apiError ? styles.blurred : ""}`}>
        <div className={styles["text-cont"]}>
          <h1 className={styles.maintext}>Join MyProject</h1>
          <p className={styles.login}>
            Already on mproject? <a href="#" className={styles.link} target="_blank">Log In</a>
          </p>

          <form className={styles.formcont} onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Choose username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                handleUsernameValidation(e.target.value);
              }}
              className={`${styles.input} ${usernameError ? styles.errorInput : ""}`}
            />
            <p className={`${styles.error} ${usernameError ? styles.errorVisible : ""}`}>{usernameError}</p>

            <input
              type="text"
              placeholder="Add your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                handleEmailValidation(e.target.value);
              }}
              className={`${styles.input} ${emailError ? styles.errorInput : ""}`}
            />
            <p className={`${styles.error} ${emailError ? styles.errorVisible : ""}`}>{emailError}</p>

            <div className={`${styles.passwordWrapper} ${inputFocused ? styles.inputFocused : ""}`}>
              <input
                maxLength={26}
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  handlePasswordValidation(e.target.value);
                }}
                onFocus={() => setInputFocused(true)}
                onBlur={() => {
                  setTimeout(() => {
                    const isInWrapper = document.activeElement?.closest(`.${styles.passwordWrapper}`);
                    if (!isInWrapper) setInputFocused(false);
                  }, 10);
                }}
                className={`${styles.input} ${passwordError ? styles.errorInput : ""}`}
              />
              <button type="button" className={styles.eyeButton} onClick={() => setShowPassword(prev => !prev)}>
                {showPassword ? <EyeSlashIcon className={styles.eyeIcon} /> : <EyeIcon className={styles.eyeIcon} />}
              </button>
            </div>
            <p className={`${styles.error} ${passwordError ? styles.errorVisible : ""}`}>{passwordError}</p>

            <div className={styles.checkboxcont}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <span className={styles.label}>
                I agree to the <a href="#" className={styles.link} target="_blank">Terms&Policy</a>
              </span>
            </div>
            <p className={`${styles.error} ${policyError ? styles.errorVisible : ""}`}>{policyError}</p>

            <button className={styles.button} type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Registration..." : "Create Account"}
            </button>

            <div className={styles.dividers}>
              <span className={styles.line}></span>
              <span className={styles.orText}>or</span>
              <span className={styles.line}></span>
            </div>

            <div className={styles.buttonslog}>
              <button type="button" className={styles.buttongoog}>
                <Image src="/google.png" className={styles.iconsg} alt="Sign in with Google" width={24} height={24} />
                <a className={styles.text} href="#" target="_blank">Sign in with Google</a>
              </button>

              <button type="button" className={styles.buttongit}>
                <Image src="/git.png" className={styles.iconsgit} alt="Sign in with GitHub" width={24} height={24} />
                <a className={styles.text} href="#" target="_blank">Sign in with GitHub</a>
              </button>
            </div>
          </form>
        </div>
      </main>

      {apiError && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.errcont}>
              <h2 className={styles.regfailedt}>Registration Failed</h2>
              <ExclamationTriangleIcon className={styles.erricon} />
            </div>
            <p className={styles.tryagaint}>Something went wrong. Please try again later.</p>
            <button onClick={() => setApiError(false)} className={styles.closebtn}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

