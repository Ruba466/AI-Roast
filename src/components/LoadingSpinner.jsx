function LoadingSpinner({ personality }) {

  return (

    <div className="rounded-3xl bg-white/5 border border-white/10 p-8 text-center">

      <div className="text-6xl animate-bounce">

        {personality.emoji}

      </div>

      <h2 className="mt-5 text-white text-xl font-bold">

        {personality.loading}

      </h2>

      <div className="mt-8 flex justify-center">

        <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>

      </div>

    </div>

  );

}

export default LoadingSpinner;