import React, { Fragment, useState } from 'react';
import Papa from 'papaparse';
import { validateNumber } from '../helper';
import { useRouter } from 'next/router';
import Center from '../components/center';
import Meta from '../meta';

export default function BulkPage() {
	const [dataSheet, setDataSheet] = useState([]);

	const router = useRouter();

	function handleChange(e) {
		const files = e.target.files;

		if (files) {
			console.log(files[0]);
			Papa.parse(files[0], {
				complete: function (results) {
					setDataSheet(results.data);
				},
			});
		}
	}

	function handleSubmit(number, name) {
		const getFirst = number.slice(0, 1);
		const changeNumber = getFirst === '8' ? `0${number.trim()}` : number.trim();

		const validate = validateNumber({ number: changeNumber });

		if (validate !== false) {
			router.push(`whatsapp://send?text=Hi, ${name}&phone=${validate}`);
		}
	}

	return (
		<Fragment>
			<Meta title='Upload Multiple WhatsApp Number' desc='Upload Multiple WhatsApp Number' />

			<div className='p-0'>
				{dataSheet.length > 0 ? (
					<div className='px-4'>
						<div className='mt-4 border-bottom pb-4'>
							<p className='m-0 text-center'>Pastikan kamu sudah mendownload aplikasi WhatsApp.</p>
							<div>
								<a target='_blank' href='https://www.whatsapp.com/download' rel='noreferrer'>
									<p className='text-center m-0'>Download Aplikasi WhatsApp</p>
								</a>
							</div>
						</div>

						<div className='mt-4'>
							<table className='table'>
								<thead>
									<tr>
										<th scope='col'>No</th>
										<th scope='col'>WhatsApp</th>
										<th scope='col'>Name</th>
										<th scope='col'>Action</th>
									</tr>
								</thead>
								<tbody>
									{dataSheet.map((item, index) => {
										return (
											<tr key={index}>
												<th scope='row'>{index + 1}</th>
												<td>{item[0]}</td>
												<td>{item[1]}</td>
												<td className='pointer text-primary' onClick={() => handleSubmit(item[0], item[1])}>
													Kirim
												</td>
											</tr>
										);
									})}
								</tbody>
							</table>
						</div>
					</div>
				) : (
					<Center>
						<div className='mb-2'>
							<h4 className='m-0 fw-bold'>Multiple Nomor</h4>
							<p>
								Download templatenya{' '}
								<a target='_blank' href='https://saiki.link/fqc6k' rel='noreferrer'>
									disini
								</a>{' '}
								dan pilih format CSV.
							</p>
						</div>

						<label htmlFor='files' className='custom-file-input'>
							Pilih File CSV
						</label>
						<input accept='.csv' onChange={(e) => handleChange(e)} id='files' style={{ visibility: 'hidden' }} type='file' />
					</Center>
				)}
			</div>
		</Fragment>
	);
}
