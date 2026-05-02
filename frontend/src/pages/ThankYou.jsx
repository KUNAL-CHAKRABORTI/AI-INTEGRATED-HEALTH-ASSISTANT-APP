const ThankYou = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-6">
      <div className="max-w-md w-full rounded-2xl border border-white/10 bg-white/10 p-8 text-center">
        <h1 className="text-3xl font-bold mb-4">✅ Thank You!</h1>
        <p className="text-gray-300 mb-6">
          Your feedback has been submitted successfully.
        </p>

        <a href="/about" className="inline-block rounded-xl bg-purple-500 px-6 py-3 font-bold text-white">
          Go Back About
        </a>
      </div>
    </div>
  );
};

export default ThankYou;