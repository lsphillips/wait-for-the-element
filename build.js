import {
	build
} from 'esbuild';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

function bundle (format, outfile)
{
	return build({
		entryPoints : [
			'./src/wait-for-the-element.js'
		],
		format,
		outfile,
		bundle : true,
		minify : true,
		target : 'es2015'
	});
}

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

await Promise.all([
	bundle('esm', 'wait-for-the-element.js'),
	bundle('cjs', 'wait-for-the-element.cjs')
]);
