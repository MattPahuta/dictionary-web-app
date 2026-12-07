function WordHeader({ word, phonetic }) {
  return (
    <div>
      <div>
        <h1 className="mb-2 text-4xl sm:text-6xl font-bold tracking-tight">
          {word}
        </h1>
        {phonetic && (
          <p className="text-lg text-purple-700 dark:text-purple-400">
            {phonetic}
          </p>
        )}
      </div>
    </div>
  );
}

export default WordHeader;
