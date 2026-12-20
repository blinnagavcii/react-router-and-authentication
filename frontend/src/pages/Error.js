import { useEffect, useState } from 'react';
import { useRouteError } from 'react-router';

import PageContent from '../components/PageContent';

function parseMessage(data) {
  if (typeof data === 'string') {
    try {
      return JSON.parse(data).message;
    } catch {
      return data;
    }
  }
  return data?.message;
}

function ErrorPage() {
  const error = useRouteError();
  const [responseMessage, setResponseMessage] = useState();

  // A Response thrown from a promise rendered by <Await> reaches us unread (no `error.data`),
  // so read its body here.
  useEffect(() => {
    if (error instanceof Response && !error.bodyUsed) {
      error.text().then((text) => setResponseMessage(parseMessage(text)));
    }
  }, [error]);

  let title = 'An error occurred!';
  let message = 'Something went wrong!';

  if (error.status === 500) {
    // A thrown `new Response(JSON.stringify(...))` arrives here as a string, so parse it
    message = parseMessage(error.data) || responseMessage || message;
  }

  if (error.status === 404) {
    title = 'Not found!';
    message = 'Could not find resource or page.';
  }

  return (
    <>
      <PageContent title={title}>
        <p>{message}</p>
      </PageContent>
    </>
  );
}

export default ErrorPage;
