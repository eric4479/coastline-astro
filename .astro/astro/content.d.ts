declare module 'astro:content' {
	interface RenderResult {
		Content: import('astro/runtime/server/index.js').AstroComponentFactory;
		headings: import('astro').MarkdownHeading[];
		remarkPluginFrontmatter: Record<string, any>;
	}
	interface Render {
		'.md': Promise<RenderResult>;
	}

	export interface RenderedContent {
		html: string;
		metadata?: {
			imagePaths: Array<string>;
			[key: string]: unknown;
		};
	}
}

declare module 'astro:content' {
	type Flatten<T> = T extends { [K: string]: infer U } ? U : never;

	export type CollectionKey = keyof AnyEntryMap;
	export type CollectionEntry<C extends CollectionKey> = Flatten<AnyEntryMap[C]>;

	export type ContentCollectionKey = keyof ContentEntryMap;
	export type DataCollectionKey = keyof DataEntryMap;

	type AllValuesOf<T> = T extends any ? T[keyof T] : never;
	type ValidContentEntrySlug<C extends keyof ContentEntryMap> = AllValuesOf<
		ContentEntryMap[C]
	>['slug'];

	/** @deprecated Use `getEntry` instead. */
	export function getEntryBySlug<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		// Note that this has to accept a regular string too, for SSR
		entrySlug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;

	/** @deprecated Use `getEntry` instead. */
	export function getDataEntryById<C extends keyof DataEntryMap, E extends keyof DataEntryMap[C]>(
		collection: C,
		entryId: E,
	): Promise<CollectionEntry<C>>;

	export function getCollection<C extends keyof AnyEntryMap, E extends CollectionEntry<C>>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => entry is E,
	): Promise<E[]>;
	export function getCollection<C extends keyof AnyEntryMap>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => unknown,
	): Promise<CollectionEntry<C>[]>;

	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(entry: {
		collection: C;
		slug: E;
	}): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(entry: {
		collection: C;
		id: E;
	}): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		slug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(
		collection: C,
		id: E,
	): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;

	/** Resolve an array of entry references from the same collection */
	export function getEntries<C extends keyof ContentEntryMap>(
		entries: {
			collection: C;
			slug: ValidContentEntrySlug<C>;
		}[],
	): Promise<CollectionEntry<C>[]>;
	export function getEntries<C extends keyof DataEntryMap>(
		entries: {
			collection: C;
			id: keyof DataEntryMap[C];
		}[],
	): Promise<CollectionEntry<C>[]>;

	export function render<C extends keyof AnyEntryMap>(
		entry: AnyEntryMap[C][string],
	): Promise<RenderResult>;

	export function reference<C extends keyof AnyEntryMap>(
		collection: C,
	): import('astro/zod').ZodEffects<
		import('astro/zod').ZodString,
		C extends keyof ContentEntryMap
			? {
					collection: C;
					slug: ValidContentEntrySlug<C>;
				}
			: {
					collection: C;
					id: keyof DataEntryMap[C];
				}
	>;
	// Allow generic `string` to avoid excessive type errors in the config
	// if `dev` is not running to update as you edit.
	// Invalid collection names will be caught at build time.
	export function reference<C extends string>(
		collection: C,
	): import('astro/zod').ZodEffects<import('astro/zod').ZodString, never>;

	type ReturnTypeOrOriginal<T> = T extends (...args: any[]) => infer R ? R : T;
	type InferEntrySchema<C extends keyof AnyEntryMap> = import('astro/zod').infer<
		ReturnTypeOrOriginal<Required<ContentConfig['collections'][C]>['schema']>
	>;

	type ContentEntryMap = {
		"blog": Record<string, {
  id: string;
  slug: string;
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">;
  render(): Render[".md"];
}>;

	};

	type DataEntryMap = {
		"benefits": {
"energy-efficiency": {
	id: "energy-efficiency";
  collection: "benefits";
  data: InferEntrySchema<"benefits">
};
"indoor-air-quality": {
	id: "indoor-air-quality";
  collection: "benefits";
  data: InferEntrySchema<"benefits">
};
"indoor-comfort": {
	id: "indoor-comfort";
  collection: "benefits";
  data: InferEntrySchema<"benefits">
};
"long-term-savings": {
	id: "long-term-savings";
  collection: "benefits";
  data: InferEntrySchema<"benefits">
};
"moisture-management": {
	id: "moisture-management";
  collection: "benefits";
  data: InferEntrySchema<"benefits">
};
};
"faqs": {
"general-1": {
	id: "general-1";
  collection: "faqs";
  data: InferEntrySchema<"faqs">
};
"general-2": {
	id: "general-2";
  collection: "faqs";
  data: InferEntrySchema<"faqs">
};
};
"processSteps": {
"01-assessment": {
	id: "01-assessment";
  collection: "processSteps";
  data: InferEntrySchema<"processSteps">
};
"02-prep": {
	id: "02-prep";
  collection: "processSteps";
  data: InferEntrySchema<"processSteps">
};
"03-application": {
	id: "03-application";
  collection: "processSteps";
  data: InferEntrySchema<"processSteps">
};
"04-trim-seal": {
	id: "04-trim-seal";
  collection: "processSteps";
  data: InferEntrySchema<"processSteps">
};
"05-final-check": {
	id: "05-final-check";
  collection: "processSteps";
  data: InferEntrySchema<"processSteps">
};
};
"services": {
"attic-air-sealing": {
	id: "attic-air-sealing";
  collection: "services";
  data: InferEntrySchema<"services">
};
"blown-in-upgrades": {
	id: "blown-in-upgrades";
  collection: "services";
  data: InferEntrySchema<"services">
};
"spray-foam": {
	id: "spray-foam";
  collection: "services";
  data: InferEntrySchema<"services">
};
};
"stats": {
"quieter-spaces": {
	id: "quieter-spaces";
  collection: "stats";
  data: InferEntrySchema<"stats">
};
"reduced-drafts": {
	id: "reduced-drafts";
  collection: "stats";
  data: InferEntrySchema<"stats">
};
"stable-temperatures": {
	id: "stable-temperatures";
  collection: "stats";
  data: InferEntrySchema<"stats">
};
};
"team": {
"member-1": {
	id: "member-1";
  collection: "team";
  data: InferEntrySchema<"team">
};
};
"testimonials": {
"sample-1": {
	id: "sample-1";
  collection: "testimonials";
  data: InferEntrySchema<"testimonials">
};
"sample-2": {
	id: "sample-2";
  collection: "testimonials";
  data: InferEntrySchema<"testimonials">
};
"sample-3": {
	id: "sample-3";
  collection: "testimonials";
  data: InferEntrySchema<"testimonials">
};
};

	};

	type AnyEntryMap = ContentEntryMap & DataEntryMap;

	export type ContentConfig = typeof import("./../../src/content/config.js");
}
