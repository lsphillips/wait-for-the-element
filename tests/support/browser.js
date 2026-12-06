import {
	build
} from 'esbuild';
import {
	JSDOM
} from 'jsdom';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

async function loadLibrary ()
{
	const {
		outputFiles
	} = await build({
		entryPoints : [
			'src/wait-for-the-element.js'
		],
		bundle     : true,
		write      : false,
		format     : 'iife',
		globalName : 'library',
		target     : 'es2015',
	});

	return outputFiles[0].text;
}

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

export async function createBrowserWithLibrary ()
{
	const {
		window
	} = new JSDOM('', {
		runScripts : 'dangerously'
	});

	const script = window.document.createElement('script');

	// Load the library.
	script.textContent = await loadLibrary();

	window.document.head.appendChild(script);

	return window;
}
