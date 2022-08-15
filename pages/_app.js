import { Fragment } from 'react';
import Header from '../components/header';
import '../styles/globals.css';
import '../styles/bootstrap.css';

function MyApp({ Component, pageProps }) {
	return (
		<Fragment>
			<Header />
			<Component {...pageProps} />
		</Fragment>
	);
}

export default MyApp;
