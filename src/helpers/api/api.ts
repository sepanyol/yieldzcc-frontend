export default import.meta.env.VITE_API_URL
  ? import.meta.env.VITE_API_URL
  : import.meta.env.NODE_ENV === 'test'
    ? 'http://localhost:3010' // mock server
    : 'http://localhost:4000'; // dev backend
