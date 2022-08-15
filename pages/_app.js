import { Fragment, useEffect } from 'react';
import Header from '../components/header';
import '../styles/globals.css';
import '../styles/bootstrap.css';

function MyApp({ Component, pageProps }) {
	useEffect(() => {
		if (window !== undefined) {
			const env = process.env.NODE_ENV;
			if (env !== 'development') {
				const getDomain = window.location.host;

				if (getDomain !== 'wasap.dev') {
					window.location.href = 'https://wasap.dev';
				}
			}
		}
	}, []);

	return (
		<Fragment>
			<Header />
			<Component {...pageProps} />
		</Fragment>
	);
}

export default MyApp;
