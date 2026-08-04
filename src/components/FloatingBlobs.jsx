function FloatingBlobs() {

  return (

    <>

      <div
        className="
        absolute
        top-10
        left-10
        w-80
        h-80
        rounded-full
        bg-cyan-500/20
        blur-3xl
        animate-blob
      "
      />

      <div
        className="
        absolute
        bottom-10
        right-10
        w-96
        h-96
        rounded-full
        bg-indigo-500/20
        blur-3xl
        animate-blob
        animation-delay-2000
      "
      />

      <div
        className="
        absolute
        top-1/2
        left-1/3
        w-72
        h-72
        rounded-full
        bg-purple-500/20
        blur-3xl
        animate-blob
        animation-delay-4000
      "
      />

    </>

  );

}

export default FloatingBlobs;