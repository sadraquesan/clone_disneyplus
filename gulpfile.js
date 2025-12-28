//importação do plugs que foram instalados
const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');


//essa funcao apenas recupera os arquivos, ainda nao estamos copilando o sass
function styles() {
    return gulp.src('./src/styles/*.scss')
    //incadeia a copilacao do sass
    .pipe(sass({ outputStyle: 'compressed' })) //comprime para ganhar na performace
    //envia os aquivos css comprimidos para uma pasta
    .pipe(gulp.dest('./dist/css'));
}

/*
    Essa funcao é responsavel pela compactação das imagens
    npm install --save-deve gulp-imagemin
    ou
    npm install --save-deve gulp-imagemin@7.1.0 para uma vercao especifica

    npm run build: copila o gulp
*/
function imagens() {
    return gulp.src('./src/images/**/*') //entra detro da pasta images e ler todos os arquivos
    .pipe(imagemin())
    //envia os aquivos css comprimidos para uma pasta
    .pipe(gulp.dest('./dist/images'));
}
//aqui eu chamo a fucao styles e images
exports.default = gulp.parallel(styles, imagens);

/*isso é para nao ter que  executar o nmp run build toda vez que fizer-mos alguma alteracao no sass
vamos configurar watch no gulp.
Para isso é só adicionar essa linha "dev": "gulp watch" no package.json apois "scripts": {
depois rodar no terminal o comando: npm run dev
essa funcao vai ficar observando alguns arquivos, e quando
eles sofrerem alguma alteracao, as funcao que passamos para o watch, seram executadas novamente*/

exports.watch = function() {
    gulp.watch('./src/styles/*.scss', gulp.parallel(styles));
}

/*o watch pode ser acessada pelo terminal, mas antes tem que instalar atravez do comando: npm install --save-dev gulp-watch
atravez do comando npm run build watch*/