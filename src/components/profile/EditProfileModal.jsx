import React, { useState } from "react";
import { useLang } from "@/contexts/LangContext";

export default function EditProfileModal({ open, onClose, initialValues = {}, onSave }) {
  const {messages} = useLang();
  const [fields, setFields] = useState({
    city: initialValues.city || "",
    address: initialValues.address || "",
    phone: initialValues.phone || "",
    email: initialValues.email || "",
  });

  const handleChange = (e) => {
    setFields({ ...fields, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(fields);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">{messages['editprofileTitle']}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">{messages['cityLabel']}</label>
            <input
              type="text"
              name="city"
              value={fields.city}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{messages['addressLabel']}</label>
            <input
              type="text"
              name="address"
              value={fields.address}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{messages['phoneTitle']}</label>
            <input
              type="tel"
              name="phone"
              value={fields.phone}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={fields.email}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              className="px-4 py-2 rounded border"
              onClick={onClose}
            >
              {messages['cancelTitle']}
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-[#206645] text-white font-semibold"
            >
              {messages['saveTitle']}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
