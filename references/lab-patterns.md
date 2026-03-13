# Lab Scaffolding Patterns — Language Reference

## TypeScript / JavaScript

### Project Structure
```
phase-N-name/
├── README.md
├── COURSE.{locale}.md
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── src/
│   ├── types.ts              # ✅ All type definitions
│   ├── module-a.ts           # 📝 Student implements
│   ├── module-b.ts           # 📝 Student implements
│   ├── helpers.ts            # ✅ Utility functions
│   ├── sample-data.ts        # ✅ Pre-built examples
│   ├── __tests__/
│   │   ├── lab1.test.ts      # ✅ Test suite
│   │   └── lab2.test.ts      # ✅ Test suite
│   └── index.ts              # ✅ Entry point
├── scripts/
│   └── grade.ts              # ✅ Auto-grading
└── fixtures/                  # ✅ Test data
```

### package.json Template
```json
{
  "name": "phase-N-name",
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "tsx src/index.ts",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:lab1": "vitest run --reporter=verbose src/__tests__/lab1.test.ts",
    "test:lab2": "vitest run --reporter=verbose src/__tests__/lab2.test.ts",
    "test:all": "vitest run --reporter=verbose",
    "grade": "tsx scripts/grade.ts"
  },
  "devDependencies": {
    "tsx": "^4.19.0",
    "typescript": "^5.5.0",
    "vitest": "^2.1.0",
    "@types/node": "^22.0.0"
  }
}
```

### tsconfig.json Template
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "esModuleInterop": true,
    "strict": true,
    "outDir": "dist",
    "rootDir": "src",
    "declaration": true,
    "sourceMap": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### vitest.config.ts Template
```typescript
import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    include: ["src/__tests__/**/*.test.ts"],
    testTimeout: 10000,
  },
});
```

### Test Pattern (Vitest)
```typescript
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MyClass } from "../module-a.js";

describe("Lab 1: MyClass", () => {
  let instance: MyClass;

  beforeEach(() => {
    vi.clearAllMocks();
    instance = new MyClass();
  });

  it("should do X when given Y", () => {
    const result = instance.method("input");
    expect(result).toBe("expected");
  });

  it("should throw on invalid input", () => {
    expect(() => instance.method("")).toThrow();
  });
});
```

### Mock Pattern (for APIs)
```typescript
vi.mock("some-sdk", () => {
  const mockMethod = vi.fn();
  return {
    default: class MockSDK {
      someService = { method: mockMethod };
    },
    __mockMethod: mockMethod,
  };
});
```

---

## Python

### Project Structure
```
phase-N-name/
├── README.md
├── COURSE.{locale}.md
├── pyproject.toml
├── requirements.txt
├── src/
│   ├── __init__.py
│   ├── types.py              # ✅ Type definitions (dataclasses/TypedDict)
│   ├── module_a.py           # 📝 Student implements
│   ├── module_b.py           # 📝 Student implements
│   ├── helpers.py            # ✅ Utility functions
│   └── sample_data.py        # ✅ Pre-built examples
├── tests/
│   ├── conftest.py           # ✅ Shared fixtures
│   ├── test_lab1.py          # ✅ Test suite
│   └── test_lab2.py          # ✅ Test suite
├── scripts/
│   └── grade.py              # ✅ Auto-grading
└── fixtures/                  # ✅ Test data
```

### TODO Pattern (Python)
```python
def function_name(param: ParamType) -> ReturnType:
    """
    Brief description of what this function does.

    TODO: Implement this function

    Requirements:
    1. Specific requirement
    2. Specific requirement
    3. Specific requirement

    HINT: Key insight for implementation

    Args:
        param: Description of parameter

    Returns:
        Description of return value
    """
    # TODO: Implement
    # Step 1: ...
    # Step 2: ...
    # Step 3: ...
    raise NotImplementedError("TODO: Implement function_name")
```

### Test Pattern (pytest)
```python
import pytest
from unittest.mock import MagicMock, patch
from src.module_a import MyClass

class TestLab1:
    def setup_method(self):
        self.instance = MyClass()

    def test_should_do_x_when_given_y(self):
        result = self.instance.method("input")
        assert result == "expected"

    def test_should_raise_on_invalid_input(self):
        with pytest.raises(ValueError):
            self.instance.method("")
```

---

## Go

### Project Structure
```
phase-N-name/
├── README.md
├── COURSE.{locale}.md
├── go.mod
├── types.go                  # ✅ All type definitions
├── module_a.go               # 📝 Student implements
├── module_b.go               # 📝 Student implements
├── helpers.go                # ✅ Utility functions
├── module_a_test.go          # ✅ Test suite
├── module_b_test.go          # ✅ Test suite
├── cmd/
│   └── main.go               # ✅ Entry point
├── scripts/
│   └── grade.sh              # ✅ Auto-grading
└── testdata/                  # ✅ Test fixtures
```

### TODO Pattern (Go)
```go
// FunctionName does X.
//
// TODO: Implement this function
//
// Requirements:
// 1. Specific requirement
// 2. Specific requirement
//
// HINT: Key insight
func FunctionName(param ParamType) (ReturnType, error) {
	// TODO: Implement
	// Step 1: ...
	// Step 2: ...
	return ReturnType{}, fmt.Errorf("TODO: Implement FunctionName")
}
```

---

## Rust

### Project Structure
```
phase-N-name/
├── README.md
├── COURSE.{locale}.md
├── Cargo.toml
├── src/
│   ├── lib.rs                # ✅ Module declarations
│   ├── types.rs              # ✅ All type definitions
│   ├── module_a.rs           # 📝 Student implements
│   ├── module_b.rs           # 📝 Student implements
│   ├── helpers.rs            # ✅ Utility functions
│   └── main.rs               # ✅ Entry point
└── tests/
    ├── lab1_test.rs           # ✅ Integration tests
    └── lab2_test.rs           # ✅ Integration tests
```

### TODO Pattern (Rust)
```rust
/// Brief description
///
/// # TODO: Implement this function
///
/// ## Requirements
/// 1. Specific requirement
/// 2. Specific requirement
///
/// ## Hint
/// Key insight for implementation
pub fn function_name(param: ParamType) -> Result<ReturnType, Error> {
    // TODO: Implement
    // Step 1: ...
    // Step 2: ...
    todo!("Implement function_name")
}
```
