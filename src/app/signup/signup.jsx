"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, AtSign, Eye, EyeOff, Facebook, Lock } from 'lucide-react';
import Logo from "../../components/header/logo/Logo";
import { useRouter } from "next/navigation";

import {auth, googleProvider, facebookProvider} from '../../firebase/auth';
import { createUserWithEmailAndPassword, signInWithPopup, sendEmailVerification } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "@/firebase/firestore";
import { useLang } from "@/contexts/LangContext";

// Email and password validation functions
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePassword = (password) => {
  const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  return re.test(password);
};

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [policyChecked, setPolicyChecked] = useState(false);
  const [policyError, setPolicyError] = useState("");
  const router = useRouter();
  const {messages} = useLang();

  const handleEmailSignUp = async (e) => {
    e.preventDefault();
    setError('');
    setEmailError('');
    setPasswordError('');
    setPolicyError('');

    let valid = true;

    if (!email) {
      setEmailError(messages['fillallfieldsTitle'] || "Please fill all fields.");
      valid = false;
    } else if (!validateEmail(email)) {
      setEmailError(messages['invalidemailTitle'] || "Invalid email address.");
      valid = false;
    }

    if (!password) {
      setPasswordError(messages['fillallfieldsTitle'] || "Please fill all fields.");
      valid = false;
    } else if (!validatePassword(password)) {
      setPasswordError(messages['weakpasswordTitle'] || 
        "Password must be at least 8 characters, and include uppercase, lowercase, number, and special character."
      );
      valid = false;
    }

    if (!policyChecked) {
      setPolicyError(messages['policyagreementrequired'] || "You must agree to the privacy policy and terms.");
      valid = false;
    }

    if (!valid) return;

    try {
      setIsLoading(true);
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      await setDoc(doc(db, "users", user.email), {
        enabled: true,
        isAdministrator: false,
        setList: false,
        role: "",
        status: "pending",
        username: user.displayName,
        userid: user.email,
      });
      router.push("/");
    } catch (err) {
      setError(err.message=="Firebase: Error (auth/email-already-in-use)." ? messages['emailalreadyinuseTitle'] || "This e-mail already exists" : err.message);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setError('');
    setEmailError('');
    setPasswordError('');
    setPolicyError('');
    if (!policyChecked) {
      setPolicyError(messages['policyagreementrequired'] || "You must agree to the privacy policy and terms.");
      return;
    }
    try {
      setIsLoading(true);
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      const userDocRef = doc(db, "users", user.email);
      const userDoc = await getDoc(userDocRef);

      if (!userDoc.exists()) {
        await setDoc(userDocRef, {
          enabled: true,
          isAdministrator: false,
          setList: false,
          role: "",
          status: "pending",
          username: user.displayName,
          userid: user.email,
        });
      }
      router.push("/");
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFacebookSignUp = async () => {
    setError('');
    setPolicyError('');
    if (!policyChecked) {
      setPolicyError(messages['policyagreementrequired'] || "You must agree to the privacy policy and terms.");
      return;
    }
    try {
      setIsLoading(true);
      await signInWithPopup(auth, facebookProvider);
      // Redirect or show success message
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="relative h-32 bg-gradient-to-r from-[#0077C8] to-[#0099FF] flex items-center justify-center">
            <div className="absolute inset-0 bg-black/10"></div>
            <h1 className="text-3xl font-bold text-white relative z-10">{messages['createaccountTitle']}</h1>
          </div>
          
          {/* Form */}
          <div className="p-6 sm:p-8">
            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm rounded-lg">
                {error}
              </div>
            )}
            
            {/* Social Sign Up */}
            <div className="flex flex-col gap-3 mb-6">
              <button
                onClick={handleGoogleSignUp}
                disabled={isLoading}
                className="flex items-center justify-center gap-3 w-full p-3 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
              >
                <Image 
                  src="/icons/google.png" 
                  alt="Google" 
                  width={24} 
                  height={24} 
                  className="w-6 h-6"
                />
                <span className="font-medium text-gray-700 dark:text-gray-200">{messages['continuewithgoogleTitle']}</span>
              </button>
              {/* Facebook signup can be enabled here */}
            </div>
            
            {/* Divider */}
            <div className="flex items-center gap-3 my-8">
              <div className="h-px bg-gray-300 dark:bg-gray-600 flex-1"></div>
              <span className="text-gray-500 dark:text-gray-400 text-sm font-medium">{messages['orTitle']}</span>
              <div className="h-px bg-gray-300 dark:bg-gray-600 flex-1"></div>
            </div>
            
            {/* Email Form */}
            <form onSubmit={handleEmailSignUp} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {messages['emailaddressLabel']}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <AtSign size={18} className="text-gray-400 dark:text-gray-500" />
                  </div>
                  <input
                    id="email"
                    type="text"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailError('');
                    }}
                    placeholder="name@example.com"
                    className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700/50 border ${emailError ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-xl focus:ring-2 focus:ring-[#0077C8] dark:focus:ring-[#3b9ede] focus:border-transparent outline-none transition-all duration-200`}
                  />
                </div>
                {emailError && <div className="text-xs text-red-500 mt-1">{emailError}</div>}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {messages['passwordTitle']}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Lock size={18} className="text-gray-400 dark:text-gray-500" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setPasswordError('');
                    }}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-12 py-3 bg-gray-50 dark:bg-gray-700/50 border ${passwordError ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-xl focus:ring-2 focus:ring-[#0077C8] dark:focus:ring-[#3b9ede] focus:border-transparent outline-none transition-all duration-200`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {passwordError && <div className="text-xs text-red-500 mt-1">{passwordError}</div>}
              </div>

              {/* Privacy Policy & Terms Checkbox */}
              <div className="flex items-start mt-2">
                <input
                  id="policy"
                  type="checkbox"
                  checked={policyChecked}
                  onChange={() => {
                    setPolicyChecked(!policyChecked);
                    setPolicyError('');
                  }}
                  className="mt-1 mr-2"
                />
                <label htmlFor="policy" className="text-xs text-gray-600 dark:text-gray-400 select-none cursor-pointer">
                  {messages['agreecreateaccountTitle'] || (
                    <>I agree to the <Link href="/privacy-policy" className="underline text-[#0077C8] dark:text-[#3b9ede]" target="_blank">Privacy Policy</Link> and <Link href="/terms" className="underline text-[#0077C8] dark:text-[#3b9ede]" target="_blank">Terms of Service</Link>.</>
                  )}
                </label>
              </div>
              {policyError && <div className="text-xs text-red-500 mt-1">{policyError}</div>}
              
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-4 bg-gradient-to-r from-[#0077C8] to-[#0099FF] hover:from-[#0066b0] hover:to-[#0088e0] text-white font-medium rounded-xl shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-70"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      {messages['createaccountTitle']}
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </div>
            </form>
            
            {/* Sign In Link */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {messages['alreadyhaveaccountTitle']}{" "}
                <Link href="/signin" className="font-medium text-[#0077C8] dark:text-[#3b9ede] hover:underline">
                  {messages['signinTitle']}
                </Link>
              </p>
            </div>
          </div>
        </div>
        
        {/* Brand */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center justify-center">
            <Logo />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
