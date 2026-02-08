'use client';

import { X } from 'lucide-react';

export default function VolunteerModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="relative w-full max-w-[720px] rounded-xl bg-white p-10 shadow-xl">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-6 top-6 text-gray-600 hover:text-black"
        >
          <X size={22} />
        </button>

        {/* Title */}
        <h2 className="text-3xl font-semibold text-[#101828]">
          Join as a volunteer
        </h2>

        {/* Description */}
        <p className="mt-3 max-w-xl text-sm text-gray-500">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
          Suspen varius enim in eros elementum tristique.
        </p>

        {/* Form */}
        <form className="mt-8 space-y-6">
          
          {/* First / Last name */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-gray-700">First Name</label>
              <input
                type="text"
                className="mt-2 w-full border-b border-gray-300 py-2 text-sm outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Last Name</label>
              <input
                type="text"
                className="mt-2 w-full border-b border-gray-300 py-2 text-sm outline-none focus:border-black"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-700">Email Id</label>
            <input
              type="email"
              className="mt-2 w-full border-b border-gray-300 py-2 text-sm outline-none focus:border-black"
            />
          </div>

          {/* Message */}
          <div>
            <label className="text-sm text-gray-700">Message</label>
            <textarea
              rows={5}
              placeholder="Type your Message"
              className="mt-2 w-full resize-none rounded-md border border-gray-200 p-4 text-sm outline-none focus:border-black"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="rounded-md bg-[#6FCF97] px-8 py-3 text-sm font-medium text-white hover:bg-[#63be89]"
          >
            Send message
          </button>
        </form>
      </div>
    </div>
  );
}
