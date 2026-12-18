.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1433 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1433 demo
grafico:
	./bin/ara1433 grafico assets/grafico.svg
serve:
	./bin/ara1433 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1433 grafico /tmp/ara1433-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1433-grafico-check.svg
	./bin/ara1433 demo > /dev/null
	./bin/ara1433 analyze exemplo/candidatos.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
