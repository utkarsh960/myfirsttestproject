import React from 'react';

function Checkout() {
  return (
    <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12">
      <h1 className="text-3xl font-bold mb-4">Checkout</h1>
      <p className="text-lg mb-6">Please enter your payment details</p>
      <form>
        <label className="block text-lg mb-2">Name:</label>
        <input type="text" className="block w-full p-2 mb-4 border border-gray-200 rounded-lg" />
        <label className="block text-lg mb-2">Email:</label>
        <input type="email" className="block w-full p-2 mb-4 border border-gray-200 rounded-lg" />
        <label className="block text-lg mb-2">Card Number:</label>
        <input type="text" className="block w-full p-2 mb-4 border border-gray-200 rounded-lg" />
        <label className="block text-lg mb-2">Expiry Date:</label>
        <input type="text" className="block w-full p-2 mb-4 border border-gray-200 rounded-lg" />
        <label className="block text-lg mb-2">CVV:</label>
        <input type="text" className="block w-full p-2 mb-4 border border-gray-200 rounded-lg" />
        <button className="bg-primary text-white hover:bg-primary-dark transition-all duration-200 rounded-lg py-2 px-4">
          Pay Now
        </button>
      </form>
    </div>
  );
}

export default Checkout;