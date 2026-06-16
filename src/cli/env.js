const parseEnv = () => {
  const parsedEnv = Object
  .entries(process.env)
  .filter(([key]) => key.startsWith('TEST_'))
  .map(([key, value]) => `${key}=${value}`)
  .join('; ')
  console.log(parsedEnv);
};

parseEnv();
