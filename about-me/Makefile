.PHONY: dev build clean

# Локальный запуск с автообновлением: http://localhost:1313
dev:
	hugo server --disableFastRender --noHTTPCache

# Сборка статического сайта в папку public/
build:
	hugo --minify

clean:
	rm -rf public resources .hugo_build.lock
