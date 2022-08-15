import Link from 'next/link';
import React, { memo } from 'react';
import styles from './Header.module.css';

export default memo(function Header() {
	return (
		<header className={styles.headerBackground}>
			<div className={styles.headerFlex}>
				<Link href='/'>
					<a style={{ textDecoration: 'none' }}>
						<h5 className='pointer '>WASAP</h5>
					</a>
				</Link>

				<nav>
					<ul className={`m-0 ${styles.ulNavigation}`}>
						<a href='http://saiki.link/me' target='_blank' rel='noreferrer'>
							<li>
								<p className='m-0'>firmnardians</p>
							</li>
						</a>

						<a href='https://github.com/firmnardians/wasap' target='_blank' rel='noreferrer'>
							<li>
								<p className='m-0'>Github</p>
							</li>
						</a>
					</ul>
				</nav>
			</div>
		</header>
	);
});
