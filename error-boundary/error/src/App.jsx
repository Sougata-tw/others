import './App.css'
import {ErrorBoundary, useErrorBoundary } from 'react-error-boundary'
function App() {
 /*
 1.show common error to all - Done
 show specific error messages based on error type - Done
 logging errors to an external service (like write in db) - To Do
 reload the page 
 */ 
  const showCustomError = ({error, resetErrorBoundary}) => {
    return (
      <div role="alert">
        <p>Something went wrong:</p>
        <pre style={{ color: 'red' }}>{error.message}</pre>
        <button onClick={resetErrorBoundary}>Try again</button>
      </div>
    )
  }
  const errorLog = (error, info) => {
    // log the error to an external service
    console.error("Logging error to external service:", error, info);
  }
  return (
    // <ErrorBoundary fallback={<h1>Something went wrong.</h1>}> //ref 1
    // <ErrorBoundary fallbackRender={showCustomError}> // ref 2
    <ErrorBoundary fallback={<>Something went wrong.</>} onError={errorLog}>
        <Content />
    </ErrorBoundary>
  )
}

export default App
const Content = () => {
   const { showBoundary } = useErrorBoundary();

  const errorCreator = () => {
    console.log("Logging error:");
    showBoundary(new Error("An intentional error occurred!"));
  }
  return <>
  <h1>Error Boundary</h1>
      <button onClick={errorCreator}>
        Throw Error
      </button>
      </>;
}