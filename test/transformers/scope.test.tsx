import { describe, it, expect } from 'vitest';
import { transform } from '../../src/index';
import scope from '../../src/transformers/scope';

describe('scope', () => {
	it('works with a simple input', async () => {
		const input = `<div>Hello world</div><style>div { color: red; }</style>`;
		const output = await transform(input, [scope({ hash: 'XXX' })]);
		expect(output).toEqual(
			`<div data-scope="XXX">Hello world</div><style>div:where([data-scope="XXX"]){color:red;}</style>`,
		);
	});

	it('only scopes seen selectors', async () => {
		const input = `<div>Hello <span>world</span></div><style>div { color: red; }</style>`;
		const output = await transform(input, [scope({ hash: 'XXX' })]);
		expect(output).toEqual(
			`<div data-scope="XXX">Hello <span>world</span></div><style>div:where([data-scope="XXX"]){color:red;}</style>`,
		);
	});

	it('keeps unmatched selectors', async () => {
		const input = `<div>Hello world</div><style>div#foo { color: red; }</style>`;
		const output = await transform(input, [scope({ hash: 'XXX' })]);
		expect(output).toEqual(
			`<div>Hello world</div><style>div#foo:where([data-scope="XXX"]){color:red;}</style>`,
		);
	});

	it('keeps unmatched :global selectors', async () => {
		const input = `<div>Hello world</div><style>:global(div#foo) { color: red; }</style>`;
		const output = await transform(input, [scope({ hash: 'XXX' })]);
		expect(output).toEqual(
			`<div>Hello world</div><style>div#foo{color:red;}</style>`,
		);
	});

	it('scopes both sides of a combinator', async () => {
		const input = `<div class="a"><p class="b">Hi</p></div><style>div.a > p.b { color: red; }</style>`;
		const output = await transform(input, [scope({ hash: 'XXX' })]);
		expect(output).toEqual(
			`<div class="a" data-scope="XXX"><p class="b" data-scope="XXX">Hi</p></div><style>div.a:where([data-scope="XXX"])>p.b:where([data-scope="XXX"]){color:red;}</style>`,
		);
	});

	it('keeps :root selector', async () => {
		const input = `<div>Hello world</div><style>:root { color: red; }</style>`;
		const output = await transform(input, [scope({ hash: 'XXX' })]);
		expect(output).toEqual(
			`<div>Hello world</div><style>:root{color:red;}</style>`,
		);
	});
	it('scopes div > * + *  selector', async () => {
		const input = `<div><span>Hello</span><span>world</span><span>!</span></div><style>div > * + * { color: red; }</style>`;
		const output = await transform(input, [scope({ hash: 'XXX' })]);
		expect(output).toEqual(
			`<div data-scope="XXX"><span data-scope="XXX">Hello</span><span data-scope="XXX">world</span><span data-scope="XXX">!</span></div><style>div:where([data-scope="XXX"])>*:where([data-scope="XXX"])+*:where([data-scope="XXX"]){color:red;}</style>`,
		);
	});
	it('keeps div > :global(* + *) selector', async () => {
		const input = `<div><span>Hello</span><span>world</span><span>!</span></div><style>div > :global(* + *) { color: red; }</style>`;
		const output = await transform(input, [scope({ hash: 'XXX' })]);
		expect(output).toEqual(
			`<div data-scope="XXX"><span>Hello</span><span>world</span><span>!</span></div><style>div:where([data-scope="XXX"])>* + *{color:red;}</style>`,
		);
	});
});

describe('attribute', () => {
	it('ignores style without attribute', async () => {
		const input = `<div>Hello world</div><style>div { color: red; }</style>`;
		const output = await transform(input, [
			scope({ hash: 'XXX', attribute: 'scoped' }),
		]);
		expect(output).toEqual(
			`<div>Hello world</div><style>div { color: red; }</style>`,
		);
	});
	it('scopes style with attribute', async () => {
		const input = `<div>Hello world</div><style scoped>div { color: red; }</style>`;
		const output = await transform(input, [
			scope({ hash: 'XXX', attribute: 'scoped' }),
		]);
		expect(output).toEqual(
			`<div data-scope="XXX">Hello world</div><style>div:where([data-scope="XXX"]){color:red;}</style>`,
		);
	});
});

describe('scope jsx', () => {
	it('works with a simple input', async () => {
		const input = (
			<>
				<div>Hello world</div>
				<style scoped>{`div { color: red; }`}</style>
			</>
		);
		const output = await transform(input, [
			scope({ hash: 'XXX', attribute: 'scoped' }),
		]);
		expect(output).toEqual(
			`<div data-scope="XXX">Hello world</div><style>div:where([data-scope="XXX"]){color:red;}</style>`,
		);
	});
});
