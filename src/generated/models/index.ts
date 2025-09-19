/* tslint:disable */
/* eslint-disable */
/**
 * 
 * @export
 * @interface BuggyOneOfExample
 */
export interface BuggyOneOfExample {
    /**
     * 
     * @type {BuggyOneOfExampleSource}
     * @memberof BuggyOneOfExample
     */
    source?: BuggyOneOfExampleSource;
}
/**
 * @type BuggyOneOfExampleSource
 * 
 * @export
 */
export type BuggyOneOfExampleSource = BuggyOneOfExampleSource | EmptyValue;

/**
 * 
 * @export
 */
export const CustomNamedSourceEnum = {
    Manual: 'MANUAL',
    Scanner: 'SCANNER',
    Other: 'OTHER'
} as const;
export type CustomNamedSourceEnum = typeof CustomNamedSourceEnum[keyof typeof CustomNamedSourceEnum];

/**
 * 
 * @export
 * @interface DirectReferenceExample
 */
export interface DirectReferenceExample {
    /**
     * 
     * @type {DirectReferenceExampleSource}
     * @memberof DirectReferenceExample
     */
    source?: DirectReferenceExampleSource;
}



/**
 * 
 * @export
 */
export const DirectReferenceExampleSource = {
    Manual: 'MANUAL',
    Scanner: 'SCANNER',
    Other: 'OTHER'
} as const;
export type DirectReferenceExampleSource = typeof DirectReferenceExampleSource[keyof typeof DirectReferenceExampleSource];


/**
 * 
 * @export
 */
export const EmptyValue = {
    Empty: ''
} as const;
export type EmptyValue = typeof EmptyValue[keyof typeof EmptyValue];

/**
 * 
 * @export
 * @interface WorkingOneOfExample
 */
export interface WorkingOneOfExample {
    /**
     * 
     * @type {WorkingOneOfExampleSource}
     * @memberof WorkingOneOfExample
     */
    source?: WorkingOneOfExampleSource;
}
/**
 * @type WorkingOneOfExampleSource
 * 
 * @export
 */
export type WorkingOneOfExampleSource = CustomNamedSourceEnum | EmptyValue;
