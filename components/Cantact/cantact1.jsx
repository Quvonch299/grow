import React from 'react'

export default function Cantact1() {
    return (
        <div className=" flex   justify-center flex-col items-center gap-[32px] max-w-7xl m-auto  rounded-xl bg-white p-10 ">

            <form className="mt-8 space-y-6">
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
                <div>
                    <label className="text-sm text-gray-700">Email Id</label>
                    <input
                        type="email"
                        className="mt-2 w-full border-b border-gray-300 py-2 text-sm outline-none focus:border-black"
                    />
                </div>
                <div>
                    <label className="text-sm text-gray-700">Message</label>
                    <textarea
                        rows={5}
                        placeholder="Type your Message"
                        className="mt-2 w-full resize-none rounded-md border border-gray-200 p-4 text-sm outline-none focus:border-black"
                    />
                </div>
            </form>
                <button
                    type="submit"
                    className="rounded-md flex justify-center items-center bg-[#6FCF97] w-[170px] h-[51px] text-sm font-medium text-white hover:bg-[#63be89]"
                >
                    Send message
                </button>
        </div>
    )
}
