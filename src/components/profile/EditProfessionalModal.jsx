"use client";
import React, { useState } from "react";
import { useLang } from "@/contexts/LangContext";

export default function EditProfessionalModal({
  open,
  onClose,
  initialValues = {},
  onSave,
}) {
  const [fields, setFields] = useState(initialValues);
  const { messages } = useLang();
  const [errors, setErrors] = useState({});

  const handleSubmit = () => {
    onSave(fields);
    onClose();
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Handle nested properties for dynamic fields
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFields({
        ...fields,
        [parent]: {
          ...fields[parent],
          [child]: type === "checkbox" ? checked : value,
        },
      });
    } else {
      setFields({
        ...fields,
        [name]: type === "checkbox" ? checked : value,
      });
    }
  };

  const renderError = (field) => {
    return errors[field] ? (
      <p className="text-red-500 text-sm mt-1">{errors[field]}</p>
    ) : null;
  };

  const handleMultiSelect = (category, item) => {
    const [parent, child] = category.split(".");
    const currentItems = [...fields[parent][child]];

    if (currentItems.includes(item)) {
      // Remove item if already selected
      const updatedItems = currentItems.filter((i) => i !== item);
      setFields({
        ...fields,
        [parent]: {
          ...fields[parent],
          [child]: updatedItems,
        },
      });
    } else {
      // Add item if not already selected
      setFields({
        ...fields,
        [parent]: {
          ...fields[parent],
          [child]: [...currentItems, item],
        },
      });
    }
  };

  if (!open) return null;

  const renderDynamicFields = () => {
    switch (fields.entryType) {
      case "careHome":
        return (
          <div className="space-y-8">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
              {messages["carehomeinputTitle"]}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="careHome.capacity"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block"
                >
                  {messages["capacityLabel"]}
                </label>
                <input
                  type="number"
                  id="careHome.capacity"
                  name="careHome.capacity"
                  value={fields.careHome.capacity}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-[#206645] focus:outline-none"
                />
                {renderError("careHome.capacity")}
              </div>

              <div>
                <label
                  htmlFor="careHome.monthlyPrice"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block"
                >
                  {messages["monthlypriceLabel"]}
                </label>
                <input
                  type="text"
                  id="careHome.monthlyPrice"
                  name="careHome.monthlyPrice"
                  value={fields.careHome.monthlyPrice}
                  onChange={handleChange}
                  placeholder="e.g., 4500-6000"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-[#206645] focus:outline-none"
                />
                {renderError("careHome.monthlyPrice")}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                {messages["accessibilityLabel"]}
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {messages["carehomeAccessibility"].map((amenity) => (
                  <div key={amenity} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`amenity-${amenity}`}
                      checked={fields.careHome.amenities.includes(amenity)}
                      onChange={() =>
                        handleMultiSelect("careHome.amenities", amenity)
                      }
                      className="h-4 w-4 text-[#206645] focus:ring-[#206645] border-gray-300 rounded"
                    />
                    <label
                      htmlFor={`amenity-${amenity}`}
                      className="ml-2 text-sm text-gray-700 dark:text-gray-200"
                    >
                      {amenity}
                    </label>
                  </div>
                ))}
              </div>
              {renderError("careHome.amenities")}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="careHome.specializations"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block"
                >
                  {messages["specializationsLabel"]}
                </label>
                <input
                  type="text"
                  id="careHome.specializations"
                  name="careHome.specializations"
                  value={fields.careHome.specializations}
                  onChange={handleChange}
                  placeholder="e.g. Alzheimer, Parkinson"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-[#206645] focus:outline-none"
                />
                {renderError("careHome.specializations")}
              </div>

              <div>
                <label
                  htmlFor="careHome.map"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block"
                >
                  {messages["mapLabel"]}
                </label>
                <input
                  type="text"
                  id="careHome.map"
                  name="careHome.map"
                  placeholder="https://www.google.com/maps/.."
                  value={fields.careHome.map}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-[#206645] focus:outline-none"
                />
                {renderError("careHome.map")}
              </div>
            </div>
          </div>
        );

      case "caregiver":
        return (
          <div className="space-y-10">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {messages["caregiverdetailsTitle"]}
            </h3>

            {/* Experience and Hourly Rate */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="caregiver.experience"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["experienceLabel"]}
                </label>
                <input
                  type="number"
                  id="caregiver.experience"
                  name="caregiver.experience"
                  value={fields.caregiver.experience}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("caregiver.experience")}
              </div>

              <div>
                <label
                  htmlFor="caregiver.hourlyRate"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["hourlyrateLabel"]}
                </label>
                <input
                  type="text"
                  id="caregiver.hourlyRate"
                  name="caregiver.hourlyRate"
                  placeholder="e.g., 30-35"
                  value={fields.caregiver.hourlyRate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("caregiver.hourlyRate")}
              </div>
            </div>

            {/* Specializations */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {messages["specializationsLabel"]}
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {messages["caregiverSpecializations"].map((spec) => (
                  <label
                    key={spec}
                    className="flex items-center text-sm text-gray-700 dark:text-gray-200"
                  >
                    <input
                      type="checkbox"
                      checked={fields.caregiver.specializations.includes(spec)}
                      onChange={() =>
                        handleMultiSelect("caregiver.specializations", spec)
                      }
                      className="h-4 w-4 text-[#206645] focus:ring-[#206645] border-gray-300 rounded mr-2"
                    />
                    {spec}
                  </label>
                ))}
              </div>
              {renderError("caregiver.specializations")}
            </div>

            {/* Availability */}
            <div>
              <label
                htmlFor="caregiver.availability"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                {messages["availability"]}
              </label>
              <select
                id="caregiver.availability"
                name="caregiver.availability"
                value={fields.caregiver.availability}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
              >
                <option value="">{messages["availabilityPlaceholder"]}</option>
                <option value="Weekdays">{messages["weekdaysTitle"]}</option>
                <option value="Weekends">{messages["weekendsTitle"]}</option>
                <option value="Evenings">{messages["eveningsTitle"]}</option>
                <option value="Mornings">{messages["morningsTitle"]}</option>
                <option value="24/7">24/7</option>
                <option value="Flexible">{messages["flexibleTitle"]}</option>
              </select>
              {renderError("caregiver.availability")}
            </div>

            {/* Certifications & Telegram */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="caregiver.certifications"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["certificationsLabel"]}
                </label>
                <input
                  type="text"
                  id="caregiver.certifications"
                  name="caregiver.certifications"
                  value={fields.caregiver.certifications}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("caregiver.certifications")}
              </div>

              <div>
                <label
                  htmlFor="caregiver.telegram"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  WhatsApp
                </label>
                <input
                  type="text"
                  id="caregiver.telegram"
                  name="caregiver.telegram"
                  placeholder="https://t.me/..."
                  value={fields.caregiver.telegram}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("caregiver.telegram")}
              </div>
            </div>
          </div>
        );

      case "nurse":
        return (
          <div className="space-y-10">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {messages["nursedetailsTitle"]}
            </h3>

            {/* Experience and Hourly Rate */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="nurse.experience"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["experienceLabel"]}
                </label>
                <input
                  type="number"
                  id="nurse.experience"
                  name="nurse.experience"
                  value={fields.nurse.experience}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("nurse.experience")}
              </div>

              <div>
                <label
                  htmlFor="nurse.hourlyRate"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["hourlyrateLabel"]}
                </label>
                <input
                  type="text"
                  id="nurse.hourlyRate"
                  name="nurse.hourlyRate"
                  placeholder="e.g., 30-35"
                  value={fields.nurse.hourlyRate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("nurse.hourlyRate")}
              </div>
            </div>

            {/* Specializations */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {messages["specializationsLabel"]}
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {messages["caregiverSpecializations"].map((spec) => (
                  <label
                    key={spec}
                    className="flex items-center text-sm text-gray-700 dark:text-gray-200"
                  >
                    <input
                      type="checkbox"
                      checked={fields.nurse.specializations.includes(spec)}
                      onChange={() =>
                        handleMultiSelect("nurse.specializations", spec)
                      }
                      className="h-4 w-4 text-[#206645] focus:ring-[#206645] border-gray-300 rounded mr-2"
                    />
                    {spec}
                  </label>
                ))}
              </div>
              {renderError("nurse.specializations")}
            </div>

            {/* Availability */}
            <div>
              <label
                htmlFor="nurse.availability"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                {messages["availability"]}
              </label>
              <select
                id="nurse.availability"
                name="nurse.availability"
                value={fields.nurse.availability}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
              >
                <option value="">{messages["availabilityPlaceholder"]}</option>
                <option value="Weekdays">{messages["weekdaysTitle"]}</option>
                <option value="Weekends">{messages["weekendsTitle"]}</option>
                <option value="Evenings">{messages["eveningsTitle"]}</option>
                <option value="Mornings">{messages["morningsTitle"]}</option>
                <option value="24/7">24/7</option>
                <option value="Flexible">{messages["flexibleTitle"]}</option>
              </select>
              {renderError("nurse.availability")}
            </div>

            {/* Certifications & Telegram */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="nurse.certifications"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["certificationsLabel"]}
                </label>
                <input
                  type="text"
                  id="nurse.certifications"
                  name="nurse.certifications"
                  value={fields.nurse.certifications}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("nurse.certifications")}
              </div>

              <div>
                <label
                  htmlFor="nurse.telegram"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  WhatsApp
                </label>
                <input
                  type="text"
                  id="nurse.telegram"
                  name="nurse.telegram"
                  placeholder="https://t.me/..."
                  value={fields.nurse.telegram}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("nurse.telegram")}
              </div>
            </div>
          </div>
        );

      case "volunteer":
        return (
          <div className="space-y-10">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {messages["volunteerdetailsTitle"]}
            </h3>

            {/* Experience and Hourly Rate */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="volunteer.experience"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["experienceLabel"]}
                </label>
                <input
                  type="number"
                  id="volunteer.experience"
                  name="volunteer.experience"
                  value={fields.volunteer.experience}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("volunteer.experience")}
              </div>

              <div>
                <label
                  htmlFor="volunteer.hourlyRate"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["hourlyrateLabel"]}
                </label>
                <input
                  type="text"
                  id="volunteer.hourlyRate"
                  name="volunteer.hourlyRate"
                  placeholder="e.g., 30-35"
                  value={fields.volunteer.hourlyRate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("volunteer.hourlyRate")}
              </div>
            </div>

            {/* Specializations */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {messages["specializationsLabel"]}
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {messages["caregiverSpecializations"].map((spec) => (
                  <label
                    key={spec}
                    className="flex items-center text-sm text-gray-700 dark:text-gray-200"
                  >
                    <input
                      type="checkbox"
                      checked={fields.volunteer.specializations.includes(spec)}
                      onChange={() =>
                        handleMultiSelect("volunteer.specializations", spec)
                      }
                      className="h-4 w-4 text-[#206645] focus:ring-[#206645] border-gray-300 rounded mr-2"
                    />
                    {spec}
                  </label>
                ))}
              </div>
              {renderError("volunteer.specializations")}
            </div>

            {/* Availability */}
            <div>
              <label
                htmlFor="volunteer.availability"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                {messages["availability"]}
              </label>
              <select
                id="volunteer.availability"
                name="volunteer.availability"
                value={fields.volunteer.availability}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
              >
                <option value="">{messages["availabilityPlaceholder"]}</option>
                <option value="Weekdays">{messages["weekdaysTitle"]}</option>
                <option value="Weekends">{messages["weekendsTitle"]}</option>
                <option value="Evenings">{messages["eveningsTitle"]}</option>
                <option value="Mornings">{messages["morningsTitle"]}</option>
                <option value="24/7">24/7</option>
                <option value="Flexible">{messages["flexibleTitle"]}</option>
              </select>
              {renderError("volunteer.availability")}
            </div>

            {/* Certifications & Telegram */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="volunteer.certifications"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["certificationsLabel"]}
                </label>
                <input
                  type="text"
                  id="volunteer.certifications"
                  name="volunteer.certifications"
                  value={fields.volunteer.certifications}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("volunteer.certifications")}
              </div>

              <div>
                <label
                  htmlFor="volunteer.telegram"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  WhatsApp
                </label>
                <input
                  type="text"
                  id="volunteer.telegram"
                  name="volunteer.telegram"
                  placeholder="https://t.me/..."
                  value={fields.volunteer.telegram}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("volunteer.telegram")}
              </div>
            </div>
          </div>
        );

      case "transport":
        return (
          <div className="space-y-10">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {messages["transportdetailsTitle"]}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="transport.hourlyRate"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["hourlyrateLabel"]}
                </label>
                <input
                  type="text"
                  id="transport.hourlyRate"
                  name="transport.hourlyRate"
                  placeholder="e.g., 30-35"
                  value={fields.transport.hourlyRate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("transport.hourlyRate")}
              </div>

              <div>
                <label
                  htmlFor="transport.serviceArea"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["serviceareaLabel"]}
                </label>
                <input
                  type="text"
                  id="transport.serviceArea"
                  name="transport.serviceArea"
                  placeholder="e.g., Kraków and surrounding areas"
                  value={fields.transport.serviceArea}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("transport.serviceArea")}
              </div>
            </div>

            <div>
              <label
                htmlFor="transport.availability"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                {messages["availability"]}
              </label>
              <select
                id="transport.availability"
                name="transport.availability"
                value={fields.transport.availability}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
              >
                <option value="">{messages["availabilityPlaceholder"]}</option>
                <option value="Weekdays">{messages["weekdaysTitle"]}</option>
                <option value="Weekends">{messages["weekendsTitle"]}</option>
                <option value="Evenings">{messages["eveningsTitle"]}</option>
                <option value="Mornings">{messages["morningsTitle"]}</option>
                <option value="24/7">24/7</option>
                <option value="Flexible">{messages["flexibleTitle"]}</option>
              </select>
              {renderError("transport.availability")}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="transport.telegram"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  WhatsApp
                </label>
                <input
                  type="text"
                  id="transport.telegram"
                  name="transport.telegram"
                  placeholder="https://t.me/..."
                  value={fields.transport.telegram}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
                />
                {renderError("transport.telegram")}
              </div>
            </div>
          </div>
        );

      case "store":
        return (
          <div className="space-y-10">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {messages["storedetailsTitle"]}
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {messages["productcategoriesTitle"]}
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {messages["productCategories"].map((category) => (
                  <div key={category} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`category-${category}`}
                      checked={fields.store.productCategories.includes(
                        category
                      )}
                      onChange={() =>
                        handleMultiSelect("store.productCategories", category)
                      }
                      className="h-4 w-4 text-[#206645] focus:ring-[#206645] border-gray-300 dark:border-gray-600 rounded"
                    />
                    <label
                      htmlFor={`category-${category}`}
                      className="ml-2 text-sm text-gray-700 dark:text-gray-200"
                    >
                      {category}
                    </label>
                  </div>
                ))}
              </div>
              {renderError("store.productCategories")}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="store.openingHours"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["openinghoursLabel"]}
                </label>
                <input
                  type="text"
                  id="store.openingHours"
                  name="store.openingHours"
                  placeholder="e.g., Mon-Fri: 9-17, Sat: 10-14"
                  value={fields.store.openingHours}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-[#206645] focus:outline-none"
                />
                {renderError("store.openingHours")}
              </div>

              <div>
                <label
                  htmlFor="store.websiteUrl"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["websiteurlLabel"]}
                </label>
                <input
                  type="url"
                  id="store.websiteUrl"
                  name="store.websiteUrl"
                  placeholder="e.g., https://www.example.com"
                  value={fields.store.websiteUrl}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-[#206645] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="store.map"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block"
                >
                  {messages["mapLabel"]}
                </label>
                <input
                  type="text"
                  id="store.map"
                  name="store.map"
                  placeholder="https://www.google.com/maps/.."
                  value={fields.store.map}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-[#206645] focus:outline-none"
                />
                {renderError("store.map")}
              </div>
            </div>
          </div>
        );

      case "institution":
        return (
          <div className="space-y-10">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {messages["institutiondetailsTitle"]}
            </h3>

            <div>
              <label
                htmlFor="transport.availability"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                {messages["categoryTitle"]}
              </label>
              <select
                id="institution.category"
                name="institution.category"
                value={fields.institution.category}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#206645] outline-none"
              >
                <option value="">{messages["categoryPlaceholder"]}</option>
                <option value="socialwelfare">
                  {messages["institutioncategoryOption1"]}
                </option>
                <option value="familysupportcenter">
                  {messages["institutioncategoryOption2"]}
                </option>
                <option value="senioroffice">
                  {messages["institutioncategoryOption3"]}
                </option>
                <option value="localprograms">
                  {messages["institutioncategoryOption4"]}
                </option>
              </select>
              {renderError("transport.availability")}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="institution.websiteUrl"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {messages["websiteurlLabel"]}
                </label>
                <input
                  type="url"
                  id="institution.websiteUrl"
                  name="institution.websiteUrl"
                  placeholder="e.g., https://www.example.com"
                  value={fields.institution.websiteUrl}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-[#206645] focus:outline-none"
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg">
        {renderDynamicFields()}
        <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              className="px-4 py-2 rounded border"
              onClick={onClose}
            >
              {messages['cancelTitle']}
            </button>
            <button
              onClick={() => handleSubmit()}
              className="px-4 py-2 rounded bg-[#206645] text-white font-semibold"
            >
              {messages['saveTitle']}
            </button>
          </div>
      </div>
    </div>
  );
}
