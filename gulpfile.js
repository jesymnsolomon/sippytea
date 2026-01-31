const { src, dest, watch, series, parallel } = require( "gulp" );
const sass = require( "gulp-sass" )( require( "sass" ) );
const cleanCSS = require( "gulp-clean-css" );
const rename = require( "gulp-rename" );
const minify = require('gulp-minify');
const concat = require( 'gulp-concat' );
const terser = require( 'gulp-terser' );
const order = require( 'gulp-order' );
const sourcemaps = require( 'gulp-sourcemaps' );

/**
 * Compiles sass files based on the given file pattern.
 * @param {string} filePattern - The file pattern that will be used for the blob.
 * @returns {Object}
 */
function compileSass( filePatterns ) {
    return src( filePatterns )
        .pipe( sass().on( "error", sass.logError ) )
        .pipe( cleanCSS() )
        .pipe( dest( "./assets" ) );
}

function transformSassToLiquidSnippet( filePatterns ) {
    return src( filePatterns )
        .pipe( sass().on( "error", sass.logError ) )
        .pipe( cleanCSS() )
        .pipe( rename( path => {
            // Change extension to liquid.
            path.extname = ".liquid";
        }) )
        .pipe( dest( "./snippets" ) );
}

// Create a function
const compileThemeStyles = compileSass.bind( this, [
    "./styles/theme.scss",
    "./styles/header.scss",
    "./styles/footer.scss"
] );

/**
 * Watches changes inside the styles folder.
 */
function watchStyles() {
    // Watch all files inside the styles folder (except for exclusions) and rebuild theme.css.
    watch( [
        "./styles/**/*.scss",
        "!./styles/(footer|header).scss"
    ], compileSass.bind( this, "./styles/theme.scss" ) );

    // Watch these files separately and only update what is necessary.
    watch( "./styles/footer.scss", compileSass.bind( this, "./styles/footer.scss" ) );
    watch( "./styles/header.scss", compileSass.bind( this, "./styles/header.scss" ) );

    // Watch all files inside the styles folder (except for exclusions) and rebuild theme.css.
    // watch( [
    //     "./scripts/*.js",
    // ], compileJS.bind( this, "scripts/*.js" ) );

    // Watch all files inside the styles folder (except for exclusions) and rebuild theme.css.
    // watch( [
    //     "./scripts/gsap/*.js",
    // ], compileGSAP.bind( this, "scripts/gsap/*.js" ) );
}

exports.js = compileThemeJS;
exports.sass = compileThemeStyles;
exports.default = watchStyles;