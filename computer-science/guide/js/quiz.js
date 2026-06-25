export const quizBank = {
  "00-orientation": [
    {
      "question": "Why does wrapping HTML parsing behind a get_open_sections() function let a teammate use it without reading the parser?",
      "options": [
        "Because abstraction hides the implementation behind a contract, so callers depend on the promised inputs and outputs, not the body",
        "Because the function runs faster than inline parsing code",
        "Because version control prevents the teammate from opening the parser file"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: abstraction hides the implementation behind a contract, so callers depend on the promised inputs and outputs, not the body. The tempting \"Because the function runs faster than inline parsing code\" option fails because it names the wrong mechanism for this learning-system case: the function runs faster than inline parsing code."
    },
    {
      "question": "git bisect finds the commit that introduced a bug in about log2 N checks across N commits. Why logarithmic rather than N?",
      "options": [
        "Because each commit is checked once in sequence until the bug appears",
        "Because each check labels a commit working or broken and halves the remaining range, a binary search",
        "Because git stores commits in a hash table with constant-time lookup"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: each check labels a commit working or broken and halves the remaining range, a binary search. The tempting \"Because each commit is checked once in sequence until the bug appears\" option fails because it names the wrong mechanism for this learning-system case: each commit is checked once in sequence until the bug appears."
    },
    {
      "question": "A green test suite proves your tests passed. Why does that not prove the program is correct?",
      "options": [
        "Tests only run on inputs you wrote, so untested inputs can still fail; passing tests certify the cases checked, not all cases",
        "Tests are run by the same code they check, so they always pass",
        "A green suite does prove correctness, which is why version control is unnecessary"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Tests only run on inputs you wrote, so untested inputs can still fail; passing tests certify the cases checked, not all cases. The tempting \"Tests are run by the same code they check, so they always pass\" option fails because it names the wrong mechanism for this learning-system case: Tests are run by the same code they check, so they always pass."
    },
    {
      "question": "If you remove version control from the loop and then break one line that fails a test, what specifically gets harder?",
      "options": [
        "The test stops detecting the failure",
        "You can no longer diff against a known-good state, so locating the broken line takes a full re-read instead of a one-screen comparison",
        "The abstraction contract changes automatically"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: You can no longer diff against a known-good state, so locating the broken line takes a full re-read instead of a one-screen comparison. The tempting \"The test stops detecting the failure\" option fails because it names the wrong mechanism for this learning-system case: The test stops detecting the failure."
    },
    {
      "question": "What does a failing test represent in the three-primitive model of the learning system?",
      "options": [
        "A commit that should be reverted before any further work",
        "A named gap between what a unit of code promised and what it actually did on a given input",
        "Proof that the abstraction boundary was drawn in the wrong place"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: A named gap between what a unit of code promised and what it actually did on a given input. The tempting \"A commit that should be reverted before any further work\" option fails because it names the wrong mechanism for this learning-system case: A commit that should be reverted before any further work."
    },
    {
      "question": "You break two commits and an older bug still has a passing test. How does that affect bisecting for the newer bug?",
      "options": [
        "It speeds up the bisect because more commits are marked broken",
        "It has no effect, since bisect only tracks one bug at a time automatically",
        "A test that passes despite the older bug can mask the signal, so a commit may read working for the wrong reason and misdirect the search"
      ],
      "answer": 2,
      "explanation": "The correct option is right because it identifies the operative mechanism: A test that passes despite the older bug can mask the signal, so a commit may read working for the wrong reason and misdirect the search. The tempting \"It speeds up the bisect because more commits are marked broken\" option fails because it names the wrong mechanism for this learning-system case: It speeds up the bisect because more commits are marked broken."
    },
    {
      "question": "Doubling the number of commits in a project adds how much to the expected number of git bisect steps?",
      "options": [
        "It doubles the number of steps, since there are twice as many commits to scan",
        "About one additional step, because the cost grows as log2 N",
        "No additional steps, because bisect cost is independent of commit count"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: About one additional step, because the cost grows as log2 N. The tempting \"It doubles the number of steps, since there are twice as many commits to scan\" option fails because it names the wrong mechanism for this learning-system case: It doubles the number of steps, since there are twice as many commits to scan."
    }
  ],
  "01-programming": [
    {
      "question": "Why does a function contract let you call login(password) without reading its body?",
      "options": [
        "Because the contract names the precondition on the input and the postcondition on the output, so you can rely on what it returns",
        "Because functions always run faster than inline code",
        "Because the body is hidden by the compiler and cannot be read"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: the contract names the precondition on the input and the postcondition on the output, so you can rely on what it returns. The tempting \"Because functions always run faster than inline code\" option fails because it names the wrong mechanism for this programming case: functions always run faster than inline code."
    },
    {
      "question": "In if (x = 5), why does the branch run every time in a language where = assigns and == compares?",
      "options": [
        "Because = checks equality the same way == does",
        "Because the assignment returns the assigned value 5, which the if reads as true",
        "Because if statements ignore their condition when it contains ="
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: the assignment returns the assigned value 5, which the if reads as true. The tempting \"Because = checks equality the same way == does\" option fails because it names the wrong mechanism for this programming case: = checks equality the same way == does."
    },
    {
      "question": "Two students hit 'place order' on the last item, and both pass the in-stock if before either decrements the count. What does this show about a per-call contract?",
      "options": [
        "The contract is wrong, so place_order() has a bug in its single-call logic",
        "A contract that holds for one call in isolation can still fail when two calls share state",
        "Shared state makes each individual call return the wrong value"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: A contract that holds for one call in isolation can still fail when two calls share state. The tempting \"The contract is wrong, so place_order() has a bug in its single-call logic\" option fails because it names the wrong mechanism for this programming case: The contract is wrong, so place_order() has a bug in its single-call logic."
    },
    {
      "question": "Trace abs(n) defined as 'return n if n >= 0 else -n' for the call abs(-3). What happens?",
      "options": [
        "The test -3 >= 0 is false, so the else branch runs and returns 3",
        "The test -3 >= 0 is true, so it returns -3",
        "The function returns -3 because n is already negative"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: The test -3 >= 0 is false, so the else branch runs and returns 3. The tempting \"The test -3 >= 0 is true, so it returns -3\" option fails because it names the wrong mechanism for this programming case: The test -3 >= 0 is true, so it returns -3."
    },
    {
      "question": "You flip a login check from password == stored to password != stored. What changes?",
      "options": [
        "Nothing changes, because both tests compare the same two values",
        "Correct passwords now get rejected and wrong ones get in, because the branch fires on the opposite condition",
        "The function stops compiling because != is not a comparison"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Correct passwords now get rejected and wrong ones get in, because the branch fires on the opposite condition. The tempting \"Nothing changes, because both tests compare the same two values\" option fails because it names the wrong mechanism for this programming case: Nothing changes, because both tests compare the same two values."
    },
    {
      "question": "What does it mean to say a variable 'binds a name to a value'?",
      "options": [
        "The name becomes a fixed constant that can never be updated",
        "The name refers to a stored value you can read and later update as the program runs",
        "The value is copied into every function automatically"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The name refers to a stored value you can read and later update as the program runs. The tempting \"The name becomes a fixed constant that can never be updated\" option fails because it names the wrong mechanism for this programming case: The name becomes a fixed constant that can never be updated."
    },
    {
      "question": "To test a function with an if/else branch, why write a test for each branch?",
      "options": [
        "Because one test of the true path proves the false path also works",
        "Because each branch runs different code, so only covering both paths confirms the whole contract",
        "Because tests must always come in pairs regardless of the code"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: each branch runs different code, so only covering both paths confirms the whole contract. The tempting \"Because one test of the true path proves the false path also works\" option fails because it names the wrong mechanism for this programming case: one test of the true path proves the false path also works."
    }
  ],
  "02-data-structures": [
    {
      "question": "A registration app does mostly membership checks (is this ID enrolled?) on 6,000 records. Why does a hash table beat an array here?",
      "options": [
        "The hash table maps each key straight to one bucket, so a lookup is O(1) average, while the array must scan up to all n entries at O(n).",
        "The hash table stores fewer bytes per record, so it fits in cache and the array does not.",
        "The array cannot store 6,000 records, so the hash table is the only option that scales."
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: The hash table maps each key straight to one bucket, so a lookup is O(1) average, while the array must scan up to all n entries at O(n). The tempting \"The hash table stores fewer bytes per record, so it fits in cache and the array does not.\" option fails because it names the wrong mechanism for this data-structures case: The hash table stores fewer bytes per record, so it fits in cache and the array does not."
    },
    {
      "question": "What does it mean that hash-table lookup is O(1) average but O(n) worst case?",
      "options": [
        "Lookups take exactly one step every time once the table is built.",
        "When keys spread evenly across buckets a lookup is constant, but if many keys collide into one bucket you scan that whole chain, which grows with n.",
        "The first lookup is O(n) to warm the cache and every later lookup is O(1)."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: When keys spread evenly across buckets a lookup is constant, but if many keys collide into one bucket you scan that whole chain, which grows with n. The tempting \"Lookups take exactly one step every time once the table is built.\" option fails because it names the wrong mechanism for this data-structures case: Lookups take exactly one step every time once the table is built."
    },
    {
      "question": "You need to list all stored keys in sorted order. Why does a balanced binary search tree beat a hash table for this operation?",
      "options": [
        "The tree caches a sorted copy of the keys, so listing is O(1).",
        "Hash tables cannot store sortable keys, only the tree can.",
        "The tree keeps keys ordered by comparison, so an in-order walk lists them in O(n), while the hash table holds no order and must sort its keys at O(n log n)."
      ],
      "answer": 2,
      "explanation": "The correct option is right because it identifies the operative mechanism: The tree keeps keys ordered by comparison, so an in-order walk lists them in O(n), while the hash table holds no order and must sort its keys at O(n log n). The tempting \"The tree caches a sorted copy of the keys, so listing is O(1).\" option fails because it names the wrong mechanism for this data-structures case: The tree caches a sorted copy of the keys, so listing is O(1)."
    },
    {
      "question": "Inserting already-sorted keys into a plain binary search tree degrades search to O(n). Why?",
      "options": [
        "Each insert is larger than the last, so every node hangs off the right child and the tree becomes a straight line of height n instead of log n.",
        "Sorted inserts overflow the tree's memory and force a linear scan of disk.",
        "The tree silently converts to an array once keys arrive in order."
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Each insert is larger than the last, so every node hangs off the right child and the tree becomes a straight line of height n instead of log n. The tempting \"Sorted inserts overflow the tree's memory and force a linear scan of disk.\" option fails because it names the wrong mechanism for this data-structures case: Sorted inserts overflow the tree's memory and force a linear scan of disk."
    },
    {
      "question": "Big-O says a hash table's lookup is O(1) and an array's is O(n). Why can the array still be faster in practice for a small list?",
      "options": [
        "Big-O measurements are only estimates and are often simply wrong.",
        "Big-O ranks growth with n and drops constants; for small n the hashing work and cache misses can cost more real cycles than a short contiguous scan.",
        "Arrays are always faster than hash tables; Big-O has the comparison backwards."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Big-O ranks growth with n and drops constants; for small n the hashing work and cache misses can cost more real cycles than a short contiguous scan. The tempting \"Big-O measurements are only estimates and are often simply wrong.\" option fails because it names the wrong mechanism for this data-structures case: Big-O measurements are only estimates and are often simply wrong."
    },
    {
      "question": "A campus food app serves pending orders. Why does swapping its queue for a stack break the intended behavior?",
      "options": [
        "A stack holds fewer orders than a queue, so older orders are dropped.",
        "A stack is slower than a queue, so orders take longer to process.",
        "A queue serves first-in first-out, but a stack serves last-in first-out, so the newest order is served first and the oldest order can wait at the bottom indefinitely."
      ],
      "answer": 2,
      "explanation": "The correct option is right because it identifies the operative mechanism: A queue serves first-in first-out, but a stack serves last-in first-out, so the newest order is served first and the oldest order can wait at the bottom indefinitely. The tempting \"A stack holds fewer orders than a queue, so older orders are dropped.\" option fails because it names the wrong mechanism for this data-structures case: A stack holds fewer orders than a queue, so older orders are dropped."
    },
    {
      "question": "In Big-O notation, why are constants and lower-order terms dropped, for example writing O(n) instead of O(3n + 50)?",
      "options": [
        "Because constants are always negligible and never affect real running time.",
        "Because the notation describes how cost grows as n gets large, where the dominant term decides scaling and constants stop mattering for the comparison.",
        "Because compilers remove constant work automatically, so it never runs."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: the notation describes how cost grows as n gets large, where the dominant term decides scaling and constants stop mattering for the comparison. The tempting \"Because constants are always negligible and never affect real running time.\" option fails because it names the wrong mechanism for this data-structures case: constants are always negligible and never affect real running time."
    }
  ],
  "03-algorithms": [
    {
      "question": "Why does the bound 3n + 7 simplify to O(n) rather than O(3n) or O(3n + 7)?",
      "options": [
        "Because Big O keeps the dominant growth term and drops constant factors and lower-order terms, all of which the constant c absorbs.",
        "Because 3n + 7 is always less than n for large inputs, so the +7 cancels the 3.",
        "Because Big O only applies to expressions with a single term, so the +7 must be deleted first."
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Big O keeps the dominant growth term and drops constant factors and lower-order terms, all of which the constant c absorbs. The tempting \"Because 3n + 7 is always less than n for large inputs, so the +7 cancels the 3.\" option fails because it names the wrong mechanism for this algorithms case: 3n + 7 is always less than n for large inputs, so the +7 cancels the 3."
    },
    {
      "question": "A loop invariant for an array-sum loop states 'after step i, the accumulator holds the sum of the first i entries.' What makes this invariant prove the algorithm correct?",
      "options": [
        "It guarantees the loop runs in O(n) time, which is what correctness means.",
        "It holds before the loop, survives each iteration, and at termination (i = n) forces the accumulator to hold the full sum.",
        "It shows the accumulator never overflows, which is the only way a sum can be wrong."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It holds before the loop, survives each iteration, and at termination (i = n) forces the accumulator to hold the full sum. The tempting \"It guarantees the loop runs in O(n) time, which is what correctness means.\" option fails because it names the wrong mechanism for this algorithms case: It guarantees the loop runs in O(n) time, which is what correctness means."
    },
    {
      "question": "When you double a sorted directory from n to 2n names, why does binary search add only one comparison while linear search doubles its work?",
      "options": [
        "Binary search caches the previous result, so the second half is free.",
        "Linear search reads memory faster, so doubling its input costs less than expected.",
        "Each binary-search step halves the names left to check, so one extra halving covers the doubled list, while linear search must scan every added name."
      ],
      "answer": 2,
      "explanation": "The correct option is right because it identifies the operative mechanism: Each binary-search step halves the names left to check, so one extra halving covers the doubled list, while linear search must scan every added name. The tempting \"Binary search caches the previous result, so the second half is free.\" option fails because it names the wrong mechanism for this algorithms case: Binary search caches the previous result, so the second half is free."
    },
    {
      "question": "Quicksort is O(n^2) in the worst case but O(n log n) on typical inputs. Why can the worst-case Big O bound mislead a design decision here?",
      "options": [
        "Because the worst case never actually occurs, so the bound is meaningless.",
        "Because Big O is only defined for sorting algorithms, not for searches.",
        "Because the worst-case bound describes rare inputs, while the average-case behavior governs how the algorithm performs on the inputs you usually feed it."
      ],
      "answer": 2,
      "explanation": "The correct option is right because it identifies the operative mechanism: the worst-case bound describes rare inputs, while the average-case behavior governs how the algorithm performs on the inputs you usually feed it. The tempting \"Because the worst case never actually occurs, so the bound is meaningless.\" option fails because it names the wrong mechanism for this algorithms case: the worst case never actually occurs, so the bound is meaningless."
    },
    {
      "question": "For a class roster of 30 students, why is an O(n^2) bubble sort a reasonable choice despite its asymptotic label?",
      "options": [
        "Because bubble sort is actually O(n) for any input under 100 items.",
        "Because Big O describes growth as n gets large, and at n = 30 the hidden constants dominate, so the asymptotic label says little about such a small input.",
        "Because O(n^2) is faster than O(n log n) whenever the data is already a roster."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Big O describes growth as n gets large, and at n = 30 the hidden constants dominate, so the asymptotic label says little about such a small input. The tempting \"Because bubble sort is actually O(n) for any input under 100 items.\" option fails because it names the wrong mechanism for this algorithms case: bubble sort is actually O(n) for any input under 100 items."
    },
    {
      "question": "The recurrence T(n) = 2T(n/2) + n captures a divide-and-conquer algorithm and solves to O(n log n). What do the parts of the recurrence represent?",
      "options": [
        "Two recursive calls on halves of the input plus O(n) work to combine them, which accumulates n work across log n levels.",
        "Two unrelated algorithms run in sequence, and the +n is a constant startup cost.",
        "A single loop that runs n times, doubling its counter each step."
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Two recursive calls on halves of the input plus O(n) work to combine them, which accumulates n work across log n levels. The tempting \"Two unrelated algorithms run in sequence, and the +n is a constant startup cost.\" option fails because it names the wrong mechanism for this algorithms case: Two unrelated algorithms run in sequence, and the +n is a constant startup cost."
    },
    {
      "question": "An O(n) algorithm with a large constant can lose to an O(n^2) algorithm on small inputs. Why does this not contradict the Big O comparison?",
      "options": [
        "Because O(n) is only smaller than O(n^2) when the constants are equal, which they rarely are.",
        "Because Big O measures memory, not time, so the running times are unrelated to the bounds.",
        "Because Big O describes growth for large n, and the constants it hides can dominate when n is small, so the asymptotically better algorithm only wins past some crossover point."
      ],
      "answer": 2,
      "explanation": "The correct option is right because it identifies the operative mechanism: Big O describes growth for large n, and the constants it hides can dominate when n is small, so the asymptotically better algorithm only wins past some crossover point. The tempting \"Because O(n) is only smaller than O(n^2) when the constants are equal, which they rarely are.\" option fails because it names the wrong mechanism for this algorithms case: O(n) is only smaller than O(n^2) when the constants are equal, which they rarely are."
    }
  ],
  "04-computer-architecture": [
    {
      "question": "Why can adding a cache speed a program up more than raising the clock frequency?",
      "options": [
        "Because a cache increases the number of registers the CPU can address at once",
        "Because main memory is far slower than the CPU, so cutting cache misses removes long stalls that a faster clock cannot hide",
        "Because caches lower the cycles-per-instruction of every arithmetic operation directly"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: main memory is far slower than the CPU, so cutting cache misses removes long stalls that a faster clock cannot hide. The tempting \"Because a cache increases the number of registers the CPU can address at once\" option fails because it names the wrong mechanism for this architecture case: a cache increases the number of registers the CPU can address at once."
    },
    {
      "question": "In the equation AMAT = hit_time + miss_rate * miss_penalty, what does the miss_penalty term represent?",
      "options": [
        "The extra cycles needed to reach a slower level of memory when data is not in the cache",
        "The fraction of accesses that find their data already in the cache",
        "The fixed time every access takes even on a cache hit"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: The extra cycles needed to reach a slower level of memory when data is not in the cache. The tempting \"The fraction of accesses that find their data already in the cache\" option fails because it names the wrong mechanism for this architecture case: The fraction of accesses that find their data already in the cache."
    },
    {
      "question": "A cache has hit_time = 1 cycle, miss_rate = 0.05, and miss_penalty = 100 cycles. If a program optimization cuts the miss rate from 0.05 to 0.02, what happens to AMAT?",
      "options": [
        "It rises from 6 to about 9 cycles because fewer hits means slower access",
        "It stays at 6 cycles because hit_time did not change",
        "It falls from 6 to 3 cycles because the penalty is paid on fewer accesses"
      ],
      "answer": 2,
      "explanation": "The correct option is right because it identifies the operative mechanism: It falls from 6 to 3 cycles because the penalty is paid on fewer accesses. The tempting \"It rises from 6 to about 9 cycles because fewer hits means slower access\" option fails because it names the wrong mechanism for this architecture case: It rises from 6 to about 9 cycles because fewer hits means slower access."
    },
    {
      "question": "Why does the CPU use bits grouped into fixed-size registers rather than working directly on decimal digits?",
      "options": [
        "Because hardware only distinguishes two stable voltage levels, so bits map naturally onto high and low signals",
        "Because binary numbers are always shorter to store than decimal numbers",
        "Because decimal arithmetic cannot represent negative numbers"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: hardware only distinguishes two stable voltage levels, so bits map naturally onto high and low signals. The tempting \"Because binary numbers are always shorter to store than decimal numbers\" option fails because it names the wrong mechanism for this architecture case: binary numbers are always shorter to store than decimal numbers."
    },
    {
      "question": "A random walk over a 64 MB array runs several times slower than a sequential walk over the same array. What changes when you shrink the array below the cache size?",
      "options": [
        "The sequential walk slows down to match the random walk because the cache is now too small",
        "Both walks run at nearly the same speed because every access now hits the cache",
        "The random walk gets even slower because small arrays cause more misses"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Both walks run at nearly the same speed because every access now hits the cache. The tempting \"The sequential walk slows down to match the random walk because the cache is now too small\" option fails because it names the wrong mechanism for this architecture case: The sequential walk slows down to match the random walk because the cache is now too small."
    },
    {
      "question": "Using time = instructions * CPI * clock_period, why might a 4 GHz CPU finish a memory-bound program slower than a 3 GHz CPU with a better cache?",
      "options": [
        "Because a higher clock frequency always increases the instruction count",
        "Because the 4 GHz chip stalls on cache misses, raising its effective CPI enough to outweigh the shorter clock period",
        "Because clock_period has no effect on total runtime once instructions are fixed"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: the 4 GHz chip stalls on cache misses, raising its effective CPI enough to outweigh the shorter clock period. The tempting \"Because a higher clock frequency always increases the instruction count\" option fails because it names the wrong mechanism for this architecture case: a higher clock frequency always increases the instruction count."
    },
    {
      "question": "What does it mean operationally that registers sit at the top of the memory hierarchy and main memory at the bottom?",
      "options": [
        "Registers are accessed in a cycle or two but hold few values, while main memory holds far more but costs hundreds of cycles to reach",
        "Registers and main memory have the same speed but registers store larger values",
        "Main memory is faster than registers because it is physically larger"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Registers are accessed in a cycle or two but hold few values, while main memory holds far more but costs hundreds of cycles to reach. The tempting \"Registers and main memory have the same speed but registers store larger values\" option fails because it names the wrong mechanism for this architecture case: Registers and main memory have the same speed but registers store larger values."
    }
  ],
  "05-operating-systems": [
    {
      "question": "Why must the kernel save the page-table root register on a context switch, not just the general registers?",
      "options": [
        "Because each process has its own virtual-to-physical mapping, so the next process must address its own memory",
        "Because the page-table root stores the CPU's clock speed",
        "Because general registers cannot be saved while interrupts are disabled"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: each process has its own virtual-to-physical mapping, so the next process must address its own memory. The tempting \"Because the page-table root stores the CPU's clock speed\" option fails because it names the wrong mechanism for this operating-systems case: the page-table root stores the CPU's clock speed."
    },
    {
      "question": "A program accesses a virtual page that currently lives on disk. What makes this page fault so expensive?",
      "options": [
        "The CPU recomputes the entire page table from scratch",
        "A disk read is on the order of 100,000 times slower than a RAM read, so the process stalls waiting for I/O",
        "The kernel must reboot the memory manager before the access can continue"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: A disk read is on the order of 100,000 times slower than a RAM read, so the process stalls waiting for I/O. The tempting \"The CPU recomputes the entire page table from scratch\" option fails because it names the wrong mechanism for this operating-systems case: The CPU recomputes the entire page table from scratch."
    },
    {
      "question": "On one core with a 10 ms round-robin quantum, what bounds the time a ready process waits before it next runs, with n ready processes?",
      "options": [
        "About (n - 1) times the quantum, since each other process runs at most one quantum first",
        "Exactly one quantum, regardless of how many processes are ready",
        "The full sum of all other processes' total burst lengths"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: About (n - 1) times the quantum, since each other process runs at most one quantum first. The tempting \"Exactly one quantum, regardless of how many processes are ready\" option fails because it names the wrong mechanism for this operating-systems case: Exactly one quantum, regardless of how many processes are ready."
    },
    {
      "question": "You run more CPU-bound processes than you have cores. Why does total useful throughput stop rising?",
      "options": [
        "The page table runs out of entries and blocks new processes",
        "Extra processes only add context-switch overhead and cache misses while the cores are already saturated",
        "The filesystem cannot name that many running programs at once"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Extra processes only add context-switch overhead and cache misses while the cores are already saturated. The tempting \"The page table runs out of entries and blocks new processes\" option fails because it names the wrong mechanism for this operating-systems case: The page table runs out of entries and blocks new processes."
    },
    {
      "question": "Round-robin's quantum is shrunk toward zero. What does the scheduler degenerate into?",
      "options": [
        "First-come-first-served, since each process runs to completion",
        "Pure overhead, since almost all time goes to context switches rather than useful work",
        "A fair share where every process finishes at exactly the same time"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Pure overhead, since almost all time goes to context switches rather than useful work. The tempting \"First-come-first-served, since each process runs to completion\" option fails because it names the wrong mechanism for this operating-systems case: First-come-first-served, since each process runs to completion."
    },
    {
      "question": "Two processes write the same file concurrently with no coordination. What does the missing lock fail to prevent?",
      "options": [
        "Interleaved writes that leave the file in a corrupt, partially-updated state",
        "The page table from mapping the file into both address spaces",
        "The scheduler from ever running both processes"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Interleaved writes that leave the file in a corrupt, partially-updated state. The tempting \"The page table from mapping the file into both address spaces\" option fails because it names the wrong mechanism for this operating-systems case: The page table from mapping the file into both address spaces."
    },
    {
      "question": "Adding more processes sometimes raises throughput and sometimes lowers it. What distinguishes the two cases?",
      "options": [
        "Whether the processes are I/O-bound and leave the CPU idle, versus CPU-bound and competing for the same cores",
        "Whether the processes were started by the same user",
        "Whether virtual memory is enabled on the machine"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Whether the processes are I/O-bound and leave the CPU idle, versus CPU-bound and competing for the same cores. The tempting \"Whether the processes were started by the same user\" option fails because it names the wrong mechanism for this operating-systems case: Whether the processes were started by the same user."
    }
  ],
  "06-networking": [
    {
      "question": "Why does splitting the network into layers let TCP offer a reliable byte stream over IP, which only promises best-effort delivery?",
      "options": [
        "Because IP secretly retransmits lost packets, so TCP just relabels them as reliable",
        "Because each layer adds one guarantee on top of the layer below, so TCP adds sequence numbers, acknowledgments, and retransmission to IP's best-effort packets",
        "Because layering makes the physical wire stop dropping packets"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: each layer adds one guarantee on top of the layer below, so TCP adds sequence numbers, acknowledgments, and retransmission to IP's best-effort packets. The tempting \"Because IP secretly retransmits lost packets, so TCP just relabels them as reliable\" option fails because it names the wrong mechanism for this networking case: IP secretly retransmits lost packets, so TCP just relabels them as reliable."
    },
    {
      "question": "A sender keeps a window W of unacknowledged bytes in flight over a path with round-trip time RTT. What is the most it can transfer per second?",
      "options": [
        "W times RTT, since a longer round trip lets more data accumulate",
        "W divided by RTT, because it can only send a new window's worth each round trip",
        "The raw link bandwidth, regardless of W or RTT"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: W divided by RTT, because it can only send a new window's worth each round trip. The tempting \"W times RTT, since a longer round trip lets more data accumulate\" option fails because it names the wrong mechanism for this networking case: W times RTT, since a longer round trip lets more data accumulate."
    },
    {
      "question": "A gigabit link has a 200 ms round-trip time but a transfer crawls. What is the most likely cause?",
      "options": [
        "The window is too small to fill the bandwidth-delay product, so throughput caps at window / RTT well below the link speed",
        "The link bandwidth was advertised falsely and is actually far lower",
        "TCP has disabled itself because the path is too fast"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: The window is too small to fill the bandwidth-delay product, so throughput caps at window / RTT well below the link speed. The tempting \"The link bandwidth was advertised falsely and is actually far lower\" option fails because it names the wrong mechanism for this networking case: The link bandwidth was advertised falsely and is actually far lower."
    },
    {
      "question": "What happens when a single TCP segment is dropped in the middle of a stream?",
      "options": [
        "The whole connection resets and the transfer restarts from the first byte",
        "The receiver withholds its acknowledgment, the sender's timer expires and resends that segment, and later segments wait behind it",
        "The segment is silently skipped and the missing bytes are filled with zeros"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The receiver withholds its acknowledgment, the sender's timer expires and resends that segment, and later segments wait behind it. The tempting \"The whole connection resets and the transfer restarts from the first byte\" option fails because it names the wrong mechanism for this networking case: The whole connection resets and the transfer restarts from the first byte."
    },
    {
      "question": "Why does a buffering video stream over crowded dorm Wi-Fi recover in visible steps rather than smoothly?",
      "options": [
        "The screen refresh rate drops whenever many users share an access point",
        "TCP congestion control halves its window on loss, then grows it back gradually, so throughput climbs in steps",
        "IP reorders the video frames and the player must sort them before each step"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: TCP congestion control halves its window on loss, then grows it back gradually, so throughput climbs in steps. The tempting \"The screen refresh rate drops whenever many users share an access point\" option fails because it names the wrong mechanism for this networking case: The screen refresh rate drops whenever many users share an access point."
    },
    {
      "question": "You widen the sending window from 1 segment to 4 on a path with a 100 ms round-trip time, sending 4 segments total. What changes?",
      "options": [
        "All 4 segments ride one round trip, cutting the transfer from about 400 ms to about 100 ms",
        "Each segment now needs its own round trip, raising the total to 400 ms",
        "Nothing changes, because window size does not affect transfer time"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: All 4 segments ride one round trip, cutting the transfer from about 400 ms to about 100 ms. The tempting \"Each segment now needs its own round trip, raising the total to 400 ms\" option fails because it names the wrong mechanism for this networking case: Each segment now needs its own round trip, raising the total to 400 ms."
    },
    {
      "question": "Why are latency and bandwidth treated as independent properties of a connection?",
      "options": [
        "They always move together, so improving one improves the other",
        "Bandwidth sets how many bytes per second the link carries, while latency sets the round-trip delay, and a wide link can still have a long round trip",
        "Latency is just bandwidth measured in the opposite direction"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Bandwidth sets how many bytes per second the link carries, while latency sets the round-trip delay, and a wide link can still have a long round trip. The tempting \"They always move together, so improving one improves the other\" option fails because it names the wrong mechanism for this networking case: They always move together, so improving one improves the other."
    }
  ],
  "07-databases": [
    {
      "question": "Why does wrapping the seat-count read and the enrollment insert in one transaction prevent a 30-seat class from holding 31 students?",
      "options": [
        "Because the transaction makes the two statements run faster than competing registrations",
        "Because the read and insert commit as one atomic unit, so no other transaction can slip an insert in between them at a strong isolation level",
        "Because a transaction caches the seat count so later reads never change"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: the read and insert commit as one atomic unit, so no other transaction can slip an insert in between them at a strong isolation level. The tempting \"Because the transaction makes the two statements run faster than competing registrations\" option fails because it names the wrong mechanism for this database case: the transaction makes the two statements run faster than competing registrations."
    },
    {
      "question": "What does a foreign key from the enrollments table to the courses table guarantee?",
      "options": [
        "Every enrollment row references a course that actually exists in the courses table",
        "Every course has at least one enrollment",
        "Enrollments are stored in the same physical order as courses"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Every enrollment row references a course that actually exists in the courses table. The tempting \"Every course has at least one enrollment\" option fails because it names the wrong mechanism for this database case: Every course has at least one enrollment."
    },
    {
      "question": "In ACID, what does the 'C' (consistency) actually promise?",
      "options": [
        "Every transaction reads the most recent committed value from every other transaction",
        "Each committed transaction moves the database from one valid state to another, with all declared constraints still satisfied",
        "All replicas of the data hold identical bytes at all times"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Each committed transaction moves the database from one valid state to another, with all declared constraints still satisfied. The tempting \"Every transaction reads the most recent committed value from every other transaction\" option fails because it names the wrong mechanism for this database case: Every transaction reads the most recent committed value from every other transaction."
    },
    {
      "question": "Two concurrent transactions each read 'one free seat' and both insert, overfilling the class. What changed to allow this anomaly?",
      "options": [
        "A foreign key was added between the tables",
        "The isolation level was weakened so one transaction could not see the other's pending insert",
        "The seat-count column was given a larger integer type"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The isolation level was weakened so one transaction could not see the other's pending insert. The tempting \"A foreign key was added between the tables\" option fails because it names the wrong mechanism for this database case: A foreign key was added between the tables."
    },
    {
      "question": "Why do the ACID guarantees stop protecting a registration that also charges a separate payment service through an API?",
      "options": [
        "Because the payment service is slower than the database",
        "Because the two systems share no single transaction, so one side can commit while the other fails, leaving them inconsistent",
        "Because APIs cannot send the data a database needs"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: the two systems share no single transaction, so one side can commit while the other fails, leaving them inconsistent. The tempting \"Because the payment service is slower than the database\" option fails because it names the wrong mechanism for this database case: the payment service is slower than the database."
    },
    {
      "question": "What does a unique constraint on a column let the database do that application code alone cannot reliably do under concurrency?",
      "options": [
        "Reject a duplicate value at commit time regardless of how many connections insert at once",
        "Make queries that read the column run in constant time",
        "Automatically compress repeated values to save storage"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Reject a duplicate value at commit time regardless of how many connections insert at once. The tempting \"Make queries that read the column run in constant time\" option fails because it names the wrong mechanism for this database case: Make queries that read the column run in constant time."
    },
    {
      "question": "If you remove the constraint that enforces the seat limit, why can consistency break even though every individual SQL statement still succeeds?",
      "options": [
        "Because removing a constraint slows down every query",
        "Because the invariant lived in the constraint, so nothing now rejects the writes that together violate it",
        "Because SQL statements only succeed when a constraint is present"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: the invariant lived in the constraint, so nothing now rejects the writes that together violate it. The tempting \"Because removing a constraint slows down every query\" option fails because it names the wrong mechanism for this database case: removing a constraint slows down every query."
    }
  ],
  "08-software-engineering": [
    {
      "question": "Why must a refactor leave the entire test suite green both before and after the change?",
      "options": [
        "Because a refactor changes structure while preserving behavior, and the unchanged green suite is the evidence that behavior held",
        "Because refactoring always adds new tests, and more passing tests prove the code improved",
        "Because green tests run faster, so the refactor reduces the build time"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: a refactor changes structure while preserving behavior, and the unchanged green suite is the evidence that behavior held. The tempting \"Because refactoring always adds new tests, and more passing tests prove the code improved\" option fails because it names the wrong mechanism for this software-engineering case: refactoring always adds new tests, and more passing tests prove the code improved."
    },
    {
      "question": "A function reaches 100 percent code coverage and all its tests pass. What does this guarantee about correctness?",
      "options": [
        "The function is provably correct for every possible input",
        "Only that every line ran during the tested inputs; untested inputs like an empty list can still crash it",
        "Nothing, because coverage and correctness are unrelated measurements"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Only that every line ran during the tested inputs; untested inputs like an empty list can still crash it. The tempting \"The function is provably correct for every possible input\" option fails because it names the wrong mechanism for this software-engineering case: The function is provably correct for every possible input."
    },
    {
      "question": "What does an API contract let you do that calling internals directly would not?",
      "options": [
        "Run the code faster, because contracts skip the implementation",
        "Rewrite the implementation behind the interface without changing the code that calls it, as long as the promised behavior holds",
        "Avoid writing tests, because the contract already proves correctness"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Rewrite the implementation behind the interface without changing the code that calls it, as long as the promised behavior holds. The tempting \"Run the code faster, because contracts skip the implementation\" option fails because it names the wrong mechanism for this software-engineering case: Run the code faster, because contracts skip the implementation."
    },
    {
      "question": "When you find a bug that the suite missed, why write a failing test that reproduces it before fixing the code?",
      "options": [
        "To slow down the fix so reviewers have time to read it",
        "To turn the missed case into a permanent check: the test goes red on the bug and green on the fix, closing the coverage gap",
        "Because tests written after a fix cannot pass"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: To turn the missed case into a permanent check: the test goes red on the bug and green on the fix, closing the coverage gap. The tempting \"To slow down the fix so reviewers have time to read it\" option fails because it names the wrong mechanism for this software-engineering case: To slow down the fix so reviewers have time to read it."
    },
    {
      "question": "What is the operational meaning of a unit test that asserts splitBill(30, 3) returns 10.00?",
      "options": [
        "It guarantees splitBill is correct for all totals and group sizes",
        "It fixes one input-output pair as an executable specification, so any future edit that breaks this case fails loudly",
        "It measures how fast splitBill runs on three people"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It fixes one input-output pair as an executable specification, so any future edit that breaks this case fails loudly. The tempting \"It guarantees splitBill is correct for all totals and group sizes\" option fails because it names the wrong mechanism for this software-engineering case: It guarantees splitBill is correct for all totals and group sizes."
    },
    {
      "question": "Skipping the code-review stage and deploying every commit straight to users mainly raises which cost?",
      "options": [
        "The cost of running the test suite, because reviews speed up CI",
        "The cost of each defect, because bugs a second reader would catch now get fixed in production under load instead of before release",
        "The cost of writing the API contract, which reviews normally generate"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The cost of each defect, because bugs a second reader would catch now get fixed in production under load instead of before release. The tempting \"The cost of running the test suite, because reviews speed up CI\" option fails because it names the wrong mechanism for this software-engineering case: The cost of running the test suite, because reviews speed up CI."
    },
    {
      "question": "Why is a regression test described as an executable specification rather than just a check?",
      "options": [
        "Because it states the expected input-output behavior in code and runs on every commit, so green means behavior matches the contract and red means an edit changed it",
        "Because it specifies how fast the code must run",
        "Because specifications and tests are unrelated, and the phrase is only a metaphor"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: it states the expected input-output behavior in code and runs on every commit, so green means behavior matches the contract and red means an edit changed it. The tempting \"Because it specifies how fast the code must run\" option fails because it names the wrong mechanism for this software-engineering case: it specifies how fast the code must run."
    }
  ],
  "i0-discrete-structures": [
    {
      "question": "In the exam-scheduling model, why does an edge between two course nodes force them into different time slots?",
      "options": [
        "An edge means the two courses share a student, so they cannot run at the same time without a conflict",
        "An edge means the two courses have the same instructor, which the model ignores",
        "An edge means the courses are in the same department and prefer adjacent slots"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: An edge means the two courses share a student, so they cannot run at the same time without a conflict. The tempting \"An edge means the two courses have the same instructor, which the model ignores\" option fails because it names the wrong mechanism for this discrete-structures case: An edge means the two courses have the same instructor, which the model ignores."
    },
    {
      "question": "What does the chromatic number of the conflict graph represent?",
      "options": [
        "The total number of courses being scheduled",
        "The fewest time slots that schedule every exam with no student double-booked",
        "The number of students enrolled in the largest course"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The fewest time slots that schedule every exam with no student double-booked. The tempting \"The total number of courses being scheduled\" option fails because it names the wrong mechanism for this discrete-structures case: The total number of courses being scheduled."
    },
    {
      "question": "Proof by induction is compared to falling dominoes. What does the inductive step correspond to?",
      "options": [
        "Showing the first domino falls",
        "Showing that whenever one domino falls it knocks over the next",
        "Counting how many dominoes there are in total"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Showing that whenever one domino falls it knocks over the next. The tempting \"Showing the first domino falls\" option fails because it names the wrong mechanism for this discrete-structures case: Showing the first domino falls."
    },
    {
      "question": "If you add a new course that shares students with every existing course, what happens to the slot count?",
      "options": [
        "It stays the same because the graph still has the same colors available",
        "It rises by one, since the new node connects to all others and needs a fresh color",
        "It drops, because more connections let the coloring reuse slots"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It rises by one, since the new node connects to all others and needs a fresh color. The tempting \"It stays the same because the graph still has the same colors available\" option fails because it names the wrong mechanism for this discrete-structures case: It stays the same because the graph still has the same colors available."
    },
    {
      "question": "Why do real exam schedulers use a good coloring rather than a provably minimal one?",
      "options": [
        "Checking that a coloring is valid is impossible in practice",
        "Finding the exact chromatic number of a general graph is NP-hard, so an optimum is too costly to compute",
        "Minimal colorings always produce student conflicts"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Finding the exact chromatic number of a general graph is NP-hard, so an optimum is too costly to compute. The tempting \"Checking that a coloring is valid is impossible in practice\" option fails because it names the wrong mechanism for this discrete-structures case: Checking that a coloring is valid is impossible in practice."
    },
    {
      "question": "Three courses A, B, and C pairwise share students, and D shares with none. How many slots does the timetable need?",
      "options": [
        "2, because D pairs with one of the others",
        "3, because A, B, and C form a triangle and D reuses any existing color",
        "4, one slot per course"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: 3, because A, B, and C form a triangle and D reuses any existing color. The tempting \"2, because D pairs with one of the others\" option fails because it names the wrong mechanism for this discrete-structures case: 2, because D pairs with one of the others."
    },
    {
      "question": "A greedy coloring returns 4 slots for a schedule. What can you conclude about the true minimum?",
      "options": [
        "The true minimum is exactly 4 slots",
        "The minimum is at most 4, but a smaller count may exist unless you prove otherwise",
        "The minimum must be 5 because greedy always undercounts"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The minimum is at most 4, but a smaller count may exist unless you prove otherwise. The tempting \"The true minimum is exactly 4 slots\" option fails because it names the wrong mechanism for this discrete-structures case: The true minimum is exactly 4 slots."
    }
  ],
  "i1-programming-languages": [
    {
      "question": "What does the typing judgment Γ ⊢ e : τ claim about an expression e?",
      "options": [
        "That e runs without crashing at runtime",
        "That in context Γ, expression e has type τ",
        "That e is the shortest program computing τ"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: That in context Γ, expression e has type τ. The tempting \"That e runs without crashing at runtime\" option fails because it names the wrong mechanism for this programming-languages case: That e runs without crashing at runtime."
    },
    {
      "question": "Why does \"12\" + 3 evaluate to \"123\" in JavaScript but fail to compile in Rust?",
      "options": [
        "JavaScript coerces the number to a string, while Rust's type checker rejects mixing str and int before the program runs",
        "Rust evaluates left to right and JavaScript right to left",
        "The two languages parse the expression into different syntax trees"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: JavaScript coerces the number to a string, while Rust's type checker rejects mixing str and int before the program runs. The tempting \"Rust evaluates left to right and JavaScript right to left\" option fails because it names the wrong mechanism for this programming-languages case: Rust evaluates left to right and JavaScript right to left."
    },
    {
      "question": "A function passes the type checker with signature int -> int. What does that guarantee?",
      "options": [
        "The function returns the mathematically correct result",
        "The function never gets stuck on a type error, but it may still return wrong values or loop forever",
        "The function always terminates"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The function never gets stuck on a type error, but it may still return wrong values or loop forever. The tempting \"The function returns the mathematically correct result\" option fails because it names the wrong mechanism for this programming-languages case: The function returns the mathematically correct result."
    },
    {
      "question": "In a static language the mismatch x + true fails at compile time; in a dynamic language the same line fails at runtime. What causes this difference?",
      "options": [
        "Dynamic languages have no concept of types at all",
        "Static checkers verify types before execution, while dynamic languages check types only when the line actually runs",
        "The dynamic language parses the expression incorrectly"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Static checkers verify types before execution, while dynamic languages check types only when the line actually runs. The tempting \"Dynamic languages have no concept of types at all\" option fails because it names the wrong mechanism for this programming-languages case: Dynamic languages have no concept of types at all."
    },
    {
      "question": "A loop builds several closures that each reference the loop counter, and all of them return the final value. What explains this?",
      "options": [
        "The closures share one binding of the counter rather than capturing its value at each iteration",
        "Closures cannot reference variables outside their own body",
        "The type checker rewrote the counter into a constant"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: The closures share one binding of the counter rather than capturing its value at each iteration. The tempting \"Closures cannot reference variables outside their own body\" option fails because it names the wrong mechanism for this programming-languages case: Closures cannot reference variables outside their own body."
    },
    {
      "question": "What does type soundness, beyond the typing rules themselves, add?",
      "options": [
        "It guarantees every program compiles eventually",
        "It guarantees a well-typed program never reaches a stuck state at runtime",
        "It guarantees the program uses the least memory possible"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It guarantees a well-typed program never reaches a stuck state at runtime. The tempting \"It guarantees every program compiles eventually\" option fails because it names the wrong mechanism for this programming-languages case: It guarantees every program compiles eventually."
    },
    {
      "question": "The parser accepts let x = 5 in x + true, but the type checker rejects it. What does this show?",
      "options": [
        "The parser has a bug, since ill-typed code should never parse",
        "Syntactic legality and well-typedness are separate checks: a grammatical program can still be ill-typed",
        "The expression is legal and the checker is too strict"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Syntactic legality and well-typedness are separate checks: a grammatical program can still be ill-typed. The tempting \"The parser has a bug, since ill-typed code should never parse\" option fails because it names the wrong mechanism for this programming-languages case: The parser has a bug, since ill-typed code should never parse."
    }
  ],
  "i2-compilers": [
    {
      "question": "In a compiler, which stage decides that 3 + 4 * 2 evaluates to 11 rather than 14?",
      "options": [
        "The lexer, because it reads the operators in order",
        "The parser, because the grammar nests multiplication below addition in the tree",
        "Code generation, because it reorders instructions for speed"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The parser, because the grammar nests multiplication below addition in the tree. The tempting \"The lexer, because it reads the operators in order\" option fails because it names the wrong mechanism for this compiler case: The lexer, because it reads the operators in order."
    },
    {
      "question": "Why is a grammar rule like expr -> expr \"+\" expr a problem?",
      "options": [
        "It is ambiguous: the same tokens can build more than one tree, so the compiler cannot pick a single meaning",
        "It is too slow because the parser must scan every token twice",
        "It forces the lexer to emit duplicate tokens"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: It is ambiguous: the same tokens can build more than one tree, so the compiler cannot pick a single meaning. The tempting \"It is too slow because the parser must scan every token twice\" option fails because it names the wrong mechanism for this compiler case: It is too slow because the parser must scan every token twice."
    },
    {
      "question": "What does an abstract syntax tree keep that a raw token stream does not?",
      "options": [
        "The exact whitespace and comments from the source file",
        "The structure and operator precedence, encoded as parent-child depth",
        "The machine instructions for the target CPU"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The structure and operator precedence, encoded as parent-child depth. The tempting \"The exact whitespace and comments from the source file\" option fails because it names the wrong mechanism for this compiler case: The exact whitespace and comments from the source file."
    },
    {
      "question": "How does an interpreter differ from a compiler for the same language?",
      "options": [
        "It uses a simpler lexer and parser that skip token classification",
        "It runs the same front end but walks the AST directly instead of generating a separate code artifact",
        "It cannot report syntax errors because it has no parser"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It runs the same front end but walks the AST directly instead of generating a separate code artifact. The tempting \"It uses a simpler lexer and parser that skip token classification\" option fails because it names the wrong mechanism for this compiler case: It uses a simpler lexer and parser that skip token classification."
    },
    {
      "question": "A 'name not defined' error most directly comes from which part of the pipeline?",
      "options": [
        "The lexer, when it cannot classify a character",
        "Semantic analysis, when the symbol table has no entry for the name",
        "Code generation, when no instruction matches the operation"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Semantic analysis, when the symbol table has no entry for the name. The tempting \"The lexer, when it cannot classify a character\" option fails because it names the wrong mechanism for this compiler case: The lexer, when it cannot classify a character."
    },
    {
      "question": "If you remove operator precedence from the parser so it groups left to right, what happens to 3 + 4 * 2?",
      "options": [
        "It still returns 11 because precedence lives in the lexer",
        "It returns 14, because the tree now adds before multiplying",
        "It fails to parse because the grammar becomes ambiguous"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It returns 14, because the tree now adds before multiplying. The tempting \"It still returns 11 because precedence lives in the lexer\" option fails because it names the wrong mechanism for this compiler case: It still returns 11 because precedence lives in the lexer."
    },
    {
      "question": "In a context-free grammar with expr -> expr \"+\" term and term -> term \"*\" factor, where does multiplication's higher precedence come from?",
      "options": [
        "From the lexer tagging * as a higher-priority token",
        "From term sitting below expr, so * binds tighter in the derived tree",
        "From code generation emitting multiply instructions first"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: From term sitting below expr, so * binds tighter in the derived tree. The tempting \"From the lexer tagging * as a higher-priority token\" option fails because it names the wrong mechanism for this compiler case: From the lexer tagging * as a higher-priority token."
    }
  ],
  "i3-distributed-systems": [
    {
      "question": "Why does a consensus protocol commit a log entry only after a majority quorum of nodes acknowledges it?",
      "options": [
        "A majority is faster to reach than waiting for every node to reply.",
        "Any two majorities of the same node set share at least one node, so they cannot commit conflicting entries.",
        "A majority guarantees the lowest possible write latency across data centers."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Any two majorities of the same node set share at least one node, so they cannot commit conflicting entries. The tempting \"A majority is faster to reach than waiting for every node to reply.\" option fails because it names the wrong mechanism for this distributed-systems case: A majority is faster to reach than waiting for every node to reply."
    },
    {
      "question": "During a network partition, what does the CAP theorem say a strongly consistent system must do?",
      "options": [
        "Keep serving writes on both sides and merge the results later.",
        "Give up availability on at least one side by refusing writes there to avoid conflicting decisions.",
        "Continue normally because partitions do not affect consistency."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Give up availability on at least one side by refusing writes there to avoid conflicting decisions. The tempting \"Keep serving writes on both sides and merge the results later.\" option fails because it names the wrong mechanism for this distributed-systems case: Keep serving writes on both sides and merge the results later."
    },
    {
      "question": "Three nodes A, B, C are split so A is alone and B, C are together. Why does the A side stop accepting writes while B, C keep going?",
      "options": [
        "A holds a minority and has no quorum, while B and C hold a majority of the three nodes.",
        "A is the former leader, and leaders always stop during a partition.",
        "B and C have more storage, so they are chosen to continue."
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: A holds a minority and has no quorum, while B and C hold a majority of the three nodes. The tempting \"A is the former leader, and leaders always stop during a partition.\" option fails because it names the wrong mechanism for this distributed-systems case: A is the former leader, and leaders always stop during a partition."
    },
    {
      "question": "What does it mean for nodes to hold replicas of an ordered log rather than just sharing a clock?",
      "options": [
        "Each node timestamps events with its local clock and trusts the earliest timestamp.",
        "Nodes converge by replaying the same sequence of events in the same order, with no shared clock required.",
        "One node acts as the clock and all others copy its time."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Nodes converge by replaying the same sequence of events in the same order, with no shared clock required. The tempting \"Each node timestamps events with its local clock and trusts the earliest timestamp.\" option fails because it names the wrong mechanism for this distributed-systems case: Each node timestamps events with its local clock and trusts the earliest timestamp."
    },
    {
      "question": "Two students hit different replicas for the last seat in the same second. Why can consensus still grant the seat exactly once?",
      "options": [
        "The load balancer always routes both requests to the same server.",
        "Both requests enter one agreed log order, so the first committed grant fixes the seat and the second resolves as full.",
        "The faster student's request physically arrives first at every node."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Both requests enter one agreed log order, so the first committed grant fixes the seat and the second resolves as full. The tempting \"The load balancer always routes both requests to the same server.\" option fails because it names the wrong mechanism for this distributed-systems case: The load balancer always routes both requests to the same server."
    },
    {
      "question": "Reading 'consensus' as free, instant agreement misses what cost?",
      "options": [
        "Each committed write waits for acknowledgments from a quorum, so it costs a network round trip across more than half the nodes.",
        "Consensus requires every node to store the entire history forever.",
        "Consensus can only run on nodes inside a single data center."
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Each committed write waits for acknowledgments from a quorum, so it costs a network round trip across more than half the nodes. The tempting \"Consensus requires every node to store the entire history forever.\" option fails because it names the wrong mechanism for this distributed-systems case: Consensus requires every node to store the entire history forever."
    },
    {
      "question": "You partition a 3-node cluster two-against-one but neither side ends up with a majority of the original three. What should both sides do?",
      "options": [
        "Both sides commit independently and reconcile when the partition heals.",
        "Both sides refuse writes, because neither holds a majority quorum to commit safely.",
        "The side with the most recent leader wins and keeps writing."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Both sides refuse writes, because neither holds a majority quorum to commit safely. The tempting \"Both sides commit independently and reconcile when the partition heals.\" option fails because it names the wrong mechanism for this distributed-systems case: Both sides commit independently and reconcile when the partition heals."
    }
  ],
  "i4-security": [
    {
      "question": "Why does a prepared statement stop SQL injection that string concatenation allows?",
      "options": [
        "It encrypts the input so the attacker cannot read the query",
        "It binds user input as a literal value, so attacker bytes can never be parsed as SQL instructions",
        "It strips dangerous characters like the single quote before running the query"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It binds user input as a literal value, so attacker bytes can never be parsed as SQL instructions. The tempting \"It encrypts the input so the attacker cannot read the query\" option fails because it names the wrong mechanism for this security case: It encrypts the input so the attacker cannot read the query."
    },
    {
      "question": "A logged-in student changes a URL from grades?id=5500 to grades?id=5501 and reads another student's record. Which assumption failed?",
      "options": [
        "That a passed authentication check also enforces per-row authorization",
        "That the password was strong enough to resist guessing",
        "That the database query used a prepared statement"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: That a passed authentication check also enforces per-row authorization. The tempting \"That the password was strong enough to resist guessing\" option fails because it names the wrong mechanism for this security case: That the password was strong enough to resist guessing."
    },
    {
      "question": "What does a threat model fundamentally express about a system?",
      "options": [
        "The asymptotic running time of the system's core algorithm",
        "The assets, trust boundaries, attacker capabilities, and the mitigation guarding each boundary",
        "The list of programming languages safe enough to build the system in"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The assets, trust boundaries, attacker capabilities, and the mitigation guarding each boundary. The tempting \"The asymptotic running time of the system's core algorithm\" option fails because it names the wrong mechanism for this security case: The asymptotic running time of the system's core algorithm."
    },
    {
      "question": "You fix SQL injection on a chat app, then it is still vulnerable to cross-site scripting. Why?",
      "options": [
        "The SQL fix introduced a new bug into the database layer",
        "Cross-site scripting is a different trust-boundary crossing into the HTML code path, so it needs context-specific escaping at that sink",
        "Prepared statements only work on read queries, not on writes"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Cross-site scripting is a different trust-boundary crossing into the HTML code path, so it needs context-specific escaping at that sink. The tempting \"The SQL fix introduced a new bug into the database layer\" option fails because it names the wrong mechanism for this security case: The SQL fix introduced a new bug into the database layer."
    },
    {
      "question": "Why is a blocklist that strips the single-quote character a weak defense against injection?",
      "options": [
        "Blocklists are slower than parameterized queries at runtime",
        "It tries to enumerate bad inputs, so encoded payloads and other sinks slip through instead of confining input to the data path",
        "It blocks legitimate users whose names contain apostrophes"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It tries to enumerate bad inputs, so encoded payloads and other sinks slip through instead of confining input to the data path. The tempting \"Blocklists are slower than parameterized queries at runtime\" option fails because it names the wrong mechanism for this security case: Blocklists are slower than parameterized queries at runtime."
    },
    {
      "question": "In the threat model, what does authentication prove that input validation does not?",
      "options": [
        "That the input has a legal shape and length",
        "Who sent the request, so the system can decide whether to trust the sender at all",
        "That the query binds parameters as literals"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Who sent the request, so the system can decide whether to trust the sender at all. The tempting \"That the input has a legal shape and length\" option fails because it names the wrong mechanism for this security case: That the input has a legal shape and length."
    },
    {
      "question": "For a secure login run against an empty users table, what must every input including the injection string return?",
      "options": [
        "Zero rows, since no valid user exists and the injection must not leak the query structure",
        "Every row, because an empty table has nothing to protect",
        "One row, the default administrator account"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Zero rows, since no valid user exists and the injection must not leak the query structure. The tempting \"Every row, because an empty table has nothing to protect\" option fails because it names the wrong mechanism for this security case: Every row, because an empty table has nothing to protect."
    }
  ],
  "i5-ai-ml": [
    {
      "question": "A model scores 99% accuracy on its training set but 61% on held-out test data. What does this gap most directly indicate?",
      "options": [
        "The model overfit: it memorized training examples instead of learning patterns that generalize",
        "The training set was too small to reach high training accuracy",
        "The loss function was computed incorrectly during training"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: The model overfit: it memorized training examples instead of learning patterns that generalize. The tempting \"The training set was too small to reach high training accuracy\" option fails because it names the wrong mechanism for this machine-learning case: The training set was too small to reach high training accuracy."
    },
    {
      "question": "Why is held-out test loss, rather than training loss, the honest measure of a model's quality?",
      "options": [
        "Test loss is always lower than training loss, so it sets a tighter bound",
        "The model tuned its parameters to minimize training loss, so a low training loss can reflect memorization rather than a rule that transfers to new data",
        "Training loss ignores the loss function while test loss includes it"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The model tuned its parameters to minimize training loss, so a low training loss can reflect memorization rather than a rule that transfers to new data. The tempting \"Test loss is always lower than training loss, so it sets a tighter bound\" option fails because it names the wrong mechanism for this machine-learning case: Test loss is always lower than training loss, so it sets a tighter bound."
    },
    {
      "question": "Empirical risk minimization chooses parameters that minimize (1/n) Σ L(f(x_i; θ), y_i). What is this quantity?",
      "options": [
        "The expected loss on all future unseen data",
        "The average loss over the training set, which is what gradient descent actually drives down",
        "The gap between training and test performance"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The average loss over the training set, which is what gradient descent actually drives down. The tempting \"The expected loss on all future unseen data\" option fails because it names the wrong mechanism for this machine-learning case: The expected loss on all future unseen data."
    },
    {
      "question": "You fit a degree-4 polynomial through 5 data points and it passes through every point exactly. Why is zero training loss not evidence of a good model?",
      "options": [
        "Zero training loss is mathematically impossible, so the fit must be wrong",
        "Polynomials cannot be used as machine learning models",
        "A model with enough capacity can fit any training set perfectly, including its noise, while predicting badly on a new point"
      ],
      "answer": 2,
      "explanation": "The correct option is right because it identifies the operative mechanism: A model with enough capacity can fit any training set perfectly, including its noise, while predicting badly on a new point. The tempting \"Zero training loss is mathematically impossible, so the fit must be wrong\" option fails because it names the wrong mechanism for this machine-learning case: Zero training loss is mathematically impossible, so the fit must be wrong."
    },
    {
      "question": "Cutting the training set from 200 examples down to 20 typically raises training accuracy toward 100%. Why?",
      "options": [
        "Fewer examples are easier for the model to memorize, so it fits all of them, while covering fewer of the patterns seen at test time",
        "Smaller datasets contain less noise, so the true pattern is clearer",
        "The loss function becomes more accurate with fewer examples"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Fewer examples are easier for the model to memorize, so it fits all of them, while covering fewer of the patterns seen at test time. The tempting \"Smaller datasets contain less noise, so the true pattern is clearer\" option fails because it names the wrong mechanism for this machine-learning case: Smaller datasets contain less noise, so the true pattern is clearer."
    },
    {
      "question": "A medical model reaches 95% accuracy on its benchmark but fails on images from a different hospital's scanner. What assumption broke?",
      "options": [
        "The loss function stopped being differentiable on the new images",
        "The model had too few parameters to handle new data",
        "The test data no longer matched the training distribution, so benchmark accuracy stopped predicting real-world accuracy"
      ],
      "answer": 2,
      "explanation": "The correct option is right because it identifies the operative mechanism: The test data no longer matched the training distribution, so benchmark accuracy stopped predicting real-world accuracy. The tempting \"The loss function stopped being differentiable on the new images\" option fails because it names the wrong mechanism for this machine-learning case: The loss function stopped being differentiable on the new images."
    },
    {
      "question": "Adding more training data or regularization tends to narrow the train-test gap. Why does this help generalization?",
      "options": [
        "It lowers training accuracy, which automatically raises test accuracy",
        "It limits the model's ability to fit noise, pushing it toward patterns that hold across both training and unseen data",
        "It removes the need for a separate test set"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It limits the model's ability to fit noise, pushing it toward patterns that hold across both training and unseen data. The tempting \"It lowers training accuracy, which automatically raises test accuracy\" option fails because it names the wrong mechanism for this machine-learning case: It lowers training accuracy, which automatically raises test accuracy."
    }
  ],
  "i6-graphics-hci": [
    {
      "question": "Why does rasterization use three edge functions to decide whether a pixel belongs to a triangle?",
      "options": [
        "A pixel is inside the triangle only when all three edge functions share the same sign, marking it on the interior side of every edge",
        "Three edge functions are needed to compute the pixel's color from the three vertices",
        "Each edge function measures the distance to one vertex, and the smallest distance wins"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: A pixel is inside the triangle only when all three edge functions share the same sign, marking it on the interior side of every edge. The tempting \"Three edge functions are needed to compute the pixel's color from the three vertices\" option fails because it names the wrong mechanism for this graphics-and-HCI case: Three edge functions are needed to compute the pixel's color from the three vertices."
    },
    {
      "question": "What does the depth test accomplish when two triangles cover the same pixel?",
      "options": [
        "It blends the two triangles' colors in proportion to their depths",
        "It keeps the fragment with the smaller depth value so the nearer surface hides the farther one",
        "It discards both fragments to avoid overdraw"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It keeps the fragment with the smaller depth value so the nearer surface hides the farther one. The tempting \"It blends the two triangles' colors in proportion to their depths\" option fails because it names the wrong mechanism for this graphics-and-HCI case: It blends the two triangles' colors in proportion to their depths."
    },
    {
      "question": "Why can GPUs shade thousands of fragments in parallel?",
      "options": [
        "The pipeline flows one direction and no stage reaches back, so each fragment resolves independently of its neighbors",
        "Fragments are sorted by color first, which removes all data dependencies",
        "The depth buffer synchronizes every fragment before shading begins"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: The pipeline flows one direction and no stage reaches back, so each fragment resolves independently of its neighbors. The tempting \"Fragments are sorted by color first, which removes all data dependencies\" option fails because it names the wrong mechanism for this graphics-and-HCI case: Fragments are sorted by color first, which removes all data dependencies."
    },
    {
      "question": "What causes z-fighting, the flickering seen where two surfaces meet?",
      "options": [
        "The shader assigns conflicting colors to the same fragment",
        "The framebuffer runs out of memory and overwrites pixels at random",
        "Two fragments have nearly equal depth, so rounding flips which one passes the depth test from pixel to pixel"
      ],
      "answer": 2,
      "explanation": "The correct option is right because it identifies the operative mechanism: Two fragments have nearly equal depth, so rounding flips which one passes the depth test from pixel to pixel. The tempting \"The shader assigns conflicting colors to the same fragment\" option fails because it names the wrong mechanism for this graphics-and-HCI case: The shader assigns conflicting colors to the same fragment."
    },
    {
      "question": "Why does the standard depth test break for transparent fragments?",
      "options": [
        "Transparent fragments have no depth value, so the test cannot run",
        "Keeping only the nearest fragment discards farther fragments that should still show through, so transparency needs back-to-front ordering instead",
        "The shader cannot assign color to transparent fragments"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Keeping only the nearest fragment discards farther fragments that should still show through, so transparency needs back-to-front ordering instead. The tempting \"Transparent fragments have no depth value, so the test cannot run\" option fails because it names the wrong mechanism for this graphics-and-HCI case: Transparent fragments have no depth value, so the test cannot run."
    },
    {
      "question": "What does affordance describe in an interface?",
      "options": [
        "The frame rate at which the interface renders without stutter",
        "Visible cues in a control's appearance that signal which action a user can perform on it",
        "The total number of pixels a control occupies on screen"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Visible cues in a control's appearance that signal which action a user can perform on it. The tempting \"The frame rate at which the interface renders without stutter\" option fails because it names the wrong mechanism for this graphics-and-HCI case: The frame rate at which the interface renders without stutter."
    },
    {
      "question": "A frame renders at a high, smooth frame rate but users still miss the main action. What does this show?",
      "options": [
        "Rasterization fidelity and affordance are separate properties, so correct rendering does not guarantee a usable layout",
        "The depth test must be misconfigured, since rendering and usability are the same thing",
        "Higher frame rate always fixes usability, so the rate must actually be low"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Rasterization fidelity and affordance are separate properties, so correct rendering does not guarantee a usable layout. The tempting \"The depth test must be misconfigured, since rendering and usability are the same thing\" option fails because it names the wrong mechanism for this graphics-and-HCI case: The depth test must be misconfigured, since rendering and usability are the same thing."
    }
  ],
  "i7-theory": [
    {
      "question": "Why can no finite automaton accept the language { a^n b^n : n >= 0 }?",
      "options": [
        "The strings can be arbitrarily long, and automata reject long inputs",
        "Matching the counts requires remembering n, but an automaton has a fixed number of states and cannot count without bound",
        "The language is undecidable, so no machine accepts it"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Matching the counts requires remembering n, but an automaton has a fixed number of states and cannot count without bound. The tempting \"The strings can be arbitrarily long, and automata reject long inputs\" option fails because it names the wrong mechanism for this theory-of-computation case: The strings can be arbitrarily long, and automata reject long inputs."
    },
    {
      "question": "What does it mean for a language to be decidable?",
      "options": [
        "Some Turing machine halts and gives the correct accept or reject answer on every input",
        "A finite automaton recognizes it in linear time",
        "A solution can be checked quickly even if it cannot be found quickly"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Some Turing machine halts and gives the correct accept or reject answer on every input. The tempting \"A finite automaton recognizes it in linear time\" option fails because it names the wrong mechanism for this theory-of-computation case: A finite automaton recognizes it in linear time."
    },
    {
      "question": "A student says an NP-complete problem is impossible to solve. What is the precise correction?",
      "options": [
        "NP-complete problems are undecidable, so no algorithm exists",
        "They are decidable; a proposed solution is checkable in polynomial time, and only the known search algorithms scale poorly",
        "They can always be solved in polynomial time once you find the right reduction"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: They are decidable; a proposed solution is checkable in polynomial time, and only the known search algorithms scale poorly. The tempting \"NP-complete problems are undecidable, so no algorithm exists\" option fails because it names the wrong mechanism for this theory-of-computation case: NP-complete problems are undecidable, so no algorithm exists."
    },
    {
      "question": "Why does proving the halting problem undecidable for Turing machines also apply to any real programming language?",
      "options": [
        "Real languages are slower, so they inherit the limitation automatically",
        "The Church-Turing thesis holds that Turing machines capture every effective procedure, so any language's halting question reduces to the same impossibility",
        "Compilers translate every program into a finite automaton, which cannot decide halting"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The Church-Turing thesis holds that Turing machines capture every effective procedure, so any language's halting question reduces to the same impossibility. The tempting \"Real languages are slower, so they inherit the limitation automatically\" option fails because it names the wrong mechanism for this theory-of-computation case: Real languages are slower, so they inherit the limitation automatically."
    },
    {
      "question": "What changes when you add a single stack to a finite automaton?",
      "options": [
        "It can now decide every undecidable problem",
        "It recognizes context-free languages, a strictly larger class than regular, because the stack supplies unbounded memory",
        "Nothing changes; the stack only speeds up the same regular languages"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It recognizes context-free languages, a strictly larger class than regular, because the stack supplies unbounded memory. The tempting \"It can now decide every undecidable problem\" option fails because it names the wrong mechanism for this theory-of-computation case: It can now decide every undecidable problem."
    },
    {
      "question": "To prove a new problem is NP-complete, what must you show beyond it being in NP?",
      "options": [
        "That it runs in exponential time on every known algorithm",
        "That a known NP-complete problem reduces to it in polynomial time, so it is at least as hard as everything in NP",
        "That a finite automaton cannot accept its language"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: That a known NP-complete problem reduces to it in polynomial time, so it is at least as hard as everything in NP. The tempting \"That it runs in exponential time on every known algorithm\" option fails because it names the wrong mechanism for this theory-of-computation case: That it runs in exponential time on every known algorithm."
    },
    {
      "question": "You change a campus password rule from a fixed letter-digit pattern to one requiring balanced parentheses in the input. What class boundary does the check cross?",
      "options": [
        "It stays regular, since both are just string patterns",
        "It moves from regular to context-free, because matching nested parentheses needs a stack a finite automaton lacks",
        "It becomes undecidable, because parenthesis depth is unbounded"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It moves from regular to context-free, because matching nested parentheses needs a stack a finite automaton lacks. The tempting \"It stays regular, since both are just string patterns\" option fails because it names the wrong mechanism for this theory-of-computation case: It stays regular, since both are just string patterns."
    }
  ],
  "i8-cloud-devops": [
    {
      "question": "A pipeline stage is described as 'gating' the next stage. What does that mean for a commit that fails the test stage?",
      "options": [
        "The commit is deployed but flagged for later review",
        "The commit is stopped before deploy, so the running service never receives the broken code",
        "The commit is merged but the test results are ignored until the next release"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The commit is stopped before deploy, so the running service never receives the broken code. The tempting \"The commit is deployed but flagged for later review\" option fails because it names the wrong mechanism for this cloud-and-reliability case: The commit is deployed but flagged for later review."
    },
    {
      "question": "An SLO sets 99.9% monthly availability. Why does that translate to roughly 43 minutes of allowed downtime per 30-day month?",
      "options": [
        "Because 0.1% of the month's ~43,200 minutes is about 43 minutes of permitted failure",
        "Because 99.9% always rounds to a fixed 43-minute industry standard",
        "Because each of the 30 days is allowed exactly 43 minutes of downtime"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: 0.1% of the month's ~43,200 minutes is about 43 minutes of permitted failure. The tempting \"Because 99.9% always rounds to a fixed 43-minute industry standard\" option fails because it names the wrong mechanism for this cloud-and-reliability case: 99.9% always rounds to a fixed 43-minute industry standard."
    },
    {
      "question": "What is the error budget for a service, and what happens when it reaches zero?",
      "options": [
        "It is the money spent on cloud servers, and at zero the service shuts down",
        "It is 1 minus the SLO expressed as allowed failure, and at zero you freeze deploys until reliability recovers",
        "It is the number of open bugs, and at zero you may deploy as often as you like"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It is 1 minus the SLO expressed as allowed failure, and at zero you freeze deploys until reliability recovers. The tempting \"It is the money spent on cloud servers, and at zero the service shuts down\" option fails because it names the wrong mechanism for this cloud-and-reliability case: It is the money spent on cloud servers, and at zero the service shuts down."
    },
    {
      "question": "Why can a container make an app that 'works on my machine' also work the same way on a teammate's laptop and the cloud server?",
      "options": [
        "It compresses the code so it transfers faster between machines",
        "It seals the code, runtime, and dependencies into one immutable image that runs identically everywhere",
        "It runs the app only on the original developer's machine and streams the output remotely"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It seals the code, runtime, and dependencies into one immutable image that runs identically everywhere. The tempting \"It compresses the code so it transfers faster between machines\" option fails because it names the wrong mechanism for this cloud-and-reliability case: It compresses the code so it transfers faster between machines."
    },
    {
      "question": "If you raise the deploy rate from once a day to once an hour while keeping the same SLO, what should you expect?",
      "options": [
        "The error budget drains faster because each deploy risks an outage, so the pipeline gates more deploys",
        "The error budget grows because more deploys mean more testing",
        "Nothing changes, since the SLO percentage is fixed regardless of deploy rate"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: The error budget drains faster because each deploy risks an outage, so the pipeline gates more deploys. The tempting \"The error budget grows because more deploys mean more testing\" option fails because it names the wrong mechanism for this cloud-and-reliability case: The error budget grows because more deploys mean more testing."
    },
    {
      "question": "A deploy passes every pipeline stage with green tests but still burns the error budget once live. Why is this not a contradiction?",
      "options": [
        "The tests must have been misconfigured; a green pipeline guarantees a healthy service",
        "The SLO measures production behavior, so real load or a dependency outage the tests never exercised can still cause failures",
        "Error budgets are only spent by failed deploys, so this should never happen"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The SLO measures production behavior, so real load or a dependency outage the tests never exercised can still cause failures. The tempting \"The tests must have been misconfigured; a green pipeline guarantees a healthy service\" option fails because it names the wrong mechanism for this cloud-and-reliability case: The tests must have been misconfigured; a green pipeline guarantees a healthy service."
    },
    {
      "question": "Two services both report a 99.9% SLO, but one spends its 43 budget minutes on quiet nights and the other during registration day. Why does the second cost more despite the identical percentage?",
      "options": [
        "The second service has a lower SLO that was reported incorrectly",
        "A flat percentage hides timing: the same downtime hits far more users when it lands during peak traffic",
        "Spending the budget during the day always counts as double against the SLO"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: A flat percentage hides timing: the same downtime hits far more users when it lands during peak traffic. The tempting \"The second service has a lower SLO that was reported incorrectly\" option fails because it names the wrong mechanism for this cloud-and-reliability case: The second service has a lower SLO that was reported incorrectly."
    }
  ],
  "a0-reading-playbook": [
    {
      "question": "A paper reports a 40% speedup over a baseline that uses no eviction policy, while the new system uses a tuned one. Why does this weaken the headline claim?",
      "options": [
        "The 40% measures the eviction policy rather than the new scheme, because the comparison varied two things at once",
        "The 40% is too small to matter for a real workload",
        "A 40% speedup is impossible without changing the hardware"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: The 40% measures the eviction policy rather than the new scheme, because the comparison varied two things at once. The tempting \"The 40% is too small to matter for a real workload\" option fails because it names the wrong mechanism for this paper-reading case: The 40% is too small to matter for a real workload."
    },
    {
      "question": "What does an ablation study let you conclude that the headline number alone cannot?",
      "options": [
        "That the paper used the largest available dataset",
        "That a specific component caused the gain, because removing it and remeasuring isolates its effect",
        "That the result will transfer to any workload"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: That a specific component caused the gain, because removing it and remeasuring isolates its effect. The tempting \"That the paper used the largest available dataset\" option fails because it names the wrong mechanism for this paper-reading case: That the paper used the largest available dataset."
    },
    {
      "question": "A reported gain holds for read-heavy traffic on one server but reverses on write-heavy traffic across ten. What is this an example of?",
      "options": [
        "A threat to validity: the claim is bounded to a workload and scale the paper tested",
        "A baseline error: the prior art was chosen incorrectly",
        "An ablation: a component was removed to find the cause"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: A threat to validity: the claim is bounded to a workload and scale the paper tested. The tempting \"A baseline error: the prior art was chosen incorrectly\" option fails because it names the wrong mechanism for this paper-reading case: A baseline error: the prior art was chosen incorrectly."
    },
    {
      "question": "Why is a weak or untuned baseline a problem when judging a paper's result?",
      "options": [
        "It makes the paper longer than needed",
        "It inflates the reported margin, because beating a strawman is easier than beating current prior art",
        "It forces the authors to run more ablations"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It inflates the reported margin, because beating a strawman is easier than beating current prior art. The tempting \"It makes the paper longer than needed\" option fails because it names the wrong mechanism for this paper-reading case: It makes the paper longer than needed."
    },
    {
      "question": "A paper claims a 2x speedup from a new index, but its ablation shows the speedup drops to 1.1x when the new index structure is turned off. What did the structure actually earn?",
      "options": [
        "The full 2x, since the ablation only removed unrelated code",
        "Roughly 1.1x, with the remaining gain coming from other choices like the dataset",
        "Nothing, because the ablation invalidates the whole result"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Roughly 1.1x, with the remaining gain coming from other choices like the dataset. The tempting \"The full 2x, since the ablation only removed unrelated code\" option fails because it names the wrong mechanism for this paper-reading case: The full 2x, since the ablation only removed unrelated code."
    },
    {
      "question": "When you read a paper's claim, why should you find the baseline and metric before trusting the number?",
      "options": [
        "Because the abstract usually hides the real claim",
        "Because a number is only meaningful relative to what it was measured against and what it measured",
        "Because the metric determines how long the paper took to write"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: a number is only meaningful relative to what it was measured against and what it measured. The tempting \"Because the abstract usually hides the real claim\" option fails because it names the wrong mechanism for this paper-reading case: the abstract usually hides the real claim."
    },
    {
      "question": "Why does a paper that states no baseline and runs no ablation rank below one that does both, even if its headline number is larger?",
      "options": [
        "Larger numbers are always less trustworthy",
        "Without a baseline and ablation, the larger number cannot be attributed to the new design or judged fair",
        "The second paper must have used better hardware"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Without a baseline and ablation, the larger number cannot be attributed to the new design or judged fair. The tempting \"Larger numbers are always less trustworthy\" option fails because it names the wrong mechanism for this paper-reading case: Larger numbers are always less trustworthy."
    }
  ],
  "a1-systems-project": [
    {
      "question": "In a service with arrival rate λ and service rate μ, why does mean latency climb toward infinity as utilization ρ = λ/μ approaches 1?",
      "options": [
        "The CPU clock physically slows down when many requests are pending",
        "Requests arrive almost as fast as the server clears them, so the queue grows without a stable bound and waiting time dominates",
        "Little's Law forbids any latency above the service time, so the system errors out"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Requests arrive almost as fast as the server clears them, so the queue grows without a stable bound and waiting time dominates. The tempting \"The CPU clock physically slows down when many requests are pending\" option fails because it names the wrong mechanism for this systems-project case: The CPU clock physically slows down when many requests are pending."
    },
    {
      "question": "A benchmark reports throughput λ = 50 requests/sec and mean latency W = 0.1 sec. By Little's Law, what is the mean number of requests in the system?",
      "options": [
        "L = 5 requests in flight",
        "L = 500 requests in flight",
        "L = 0.002 requests in flight"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: L = 5 requests in flight. The tempting \"L = 500 requests in flight\" option fails because it names the wrong mechanism for this systems-project case: L = 500 requests in flight."
    },
    {
      "question": "Your service uses one worker with a fixed 5 ms service time. You add a second identical worker. What happens to the sustainable arrival rate?",
      "options": [
        "It stays the same because each request still takes 5 ms",
        "It roughly doubles, because two workers can process two requests in parallel and the service rate μ doubles",
        "It quadruples, because latency and throughput both double"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It roughly doubles, because two workers can process two requests in parallel and the service rate μ doubles. The tempting \"It stays the same because each request still takes 5 ms\" option fails because it names the wrong mechanism for this systems-project case: It stays the same because each request still takes 5 ms."
    },
    {
      "question": "Why can a service that hits 10,000 req/sec on synthetic uniform traffic still collapse on real traffic at a lower rate?",
      "options": [
        "Real traffic always contains more total requests than synthetic traffic",
        "A bursty workload that concentrates on one hot key serializes on a single resource, so the measured uniform number does not predict the skewed case",
        "Synthetic benchmarks disable the CPU cache, inflating the number"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: A bursty workload that concentrates on one hot key serializes on a single resource, so the measured uniform number does not predict the skewed case. The tempting \"Real traffic always contains more total requests than synthetic traffic\" option fails because it names the wrong mechanism for this systems-project case: Real traffic always contains more total requests than synthetic traffic."
    },
    {
      "question": "What does the abstraction boundary of a systems component let you reason about before you look at the implementation?",
      "options": [
        "The exact wall-clock latency on any future machine",
        "The inputs, outputs, shared state, and invariant the component must preserve, independent of internal code",
        "The number of lines of code the component will need"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The inputs, outputs, shared state, and invariant the component must preserve, independent of internal code. The tempting \"The exact wall-clock latency on any future machine\" option fails because it names the wrong mechanism for this systems-project case: The exact wall-clock latency on any future machine."
    },
    {
      "question": "Past the saturation point where λ exceeds μ, what happens to measured throughput as you keep increasing offered load?",
      "options": [
        "Throughput keeps rising linearly with offered load",
        "Throughput flattens at the service rate μ while latency and queue length keep growing",
        "Throughput drops to zero immediately because the queue is full"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Throughput flattens at the service rate μ while latency and queue length keep growing. The tempting \"Throughput keeps rising linearly with offered load\" option fails because it names the wrong mechanism for this systems-project case: Throughput keeps rising linearly with offered load."
    },
    {
      "question": "Why is reporting a single throughput number without the workload that produced it misleading?",
      "options": [
        "Throughput is always identical across workloads, so the number is redundant",
        "The bottleneck and saturation point depend on the request mix, cache state, and concurrency, so the same service yields different numbers under different workloads",
        "Throughput can only be measured on one machine, so the number never transfers"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The bottleneck and saturation point depend on the request mix, cache state, and concurrency, so the same service yields different numbers under different workloads. The tempting \"Throughput is always identical across workloads, so the number is redundant\" option fails because it names the wrong mechanism for this systems-project case: Throughput is always identical across workloads, so the number is redundant."
    }
  ],
  "a2-algorithm-research": [
    {
      "question": "Why must any comparison sort use at least Omega(n log n) comparisons in the worst case?",
      "options": [
        "Because a binary decision tree separating all n! orderings needs height at least log2(n!), which is Theta(n log n)",
        "Because copying n elements during a merge always costs n log n operations",
        "Because n log n is the time to allocate memory for n items"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: a binary decision tree separating all n! orderings needs height at least log2(n!), which is Theta(n log n). The tempting \"Because copying n elements during a merge always costs n log n operations\" option fails because it names the wrong mechanism for this algorithm-research case: copying n elements during a merge always costs n log n operations."
    },
    {
      "question": "What does it mean that appending to a doubling dynamic array costs O(1) amortized even though one append can cost O(n)?",
      "options": [
        "Every individual append is guaranteed to run in constant time with no exceptions",
        "The total cost of any sequence of n appends is O(n), so the average per append is O(1) despite rare expensive copies",
        "The array never actually copies elements, so the worst case is also O(1)"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The total cost of any sequence of n appends is O(n), so the average per append is O(1) despite rare expensive copies. The tempting \"Every individual append is guaranteed to run in constant time with no exceptions\" option fails because it names the wrong mechanism for this algorithm-research case: Every individual append is guaranteed to run in constant time with no exceptions."
    },
    {
      "question": "You change a dynamic array's growth rule from doubling capacity to adding a fixed 10 slots. What happens to the amortized cost per append?",
      "options": [
        "It stays O(1) because the array still grows to hold every element",
        "It improves to O(log n) because growth is smaller and more frequent",
        "It rises to O(n) per append because copies happen every 10 appends and each copies a growing array, totaling about n^2/20 copies"
      ],
      "answer": 2,
      "explanation": "The correct option is right because it identifies the operative mechanism: It rises to O(n) per append because copies happen every 10 appends and each copies a growing array, totaling about n^2/20 copies. The tempting \"It stays O(1) because the array still grows to hold every element\" option fails because it names the wrong mechanism for this algorithm-research case: It stays O(1) because the array still grows to hold every element."
    },
    {
      "question": "Counting sort runs in O(n) on integer keys, beating the Omega(n log n) sorting bound. Why is this not a contradiction?",
      "options": [
        "The Omega(n log n) bound only constrains algorithms that order elements by comparing keys; counting sort indexes by key value instead",
        "Counting sort is not actually a correct sorting algorithm",
        "The lower bound is only a heuristic that any clever algorithm can beat"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: The Omega(n log n) bound only constrains algorithms that order elements by comparing keys; counting sort indexes by key value instead. The tempting \"Counting sort is not actually a correct sorting algorithm\" option fails because it names the wrong mechanism for this algorithm-research case: Counting sort is not actually a correct sorting algorithm."
    },
    {
      "question": "In the accounting method for the doubling array, why do we charge each append more than its bare cost (for example 3 units)?",
      "options": [
        "To make the analysis pessimistic so the real cost is always lower",
        "So the extra credit stored on cheap appends prepays for the rare full copy, keeping the stored credit non-negative",
        "Because each append physically performs three memory writes"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: So the extra credit stored on cheap appends prepays for the rare full copy, keeping the stored credit non-negative. The tempting \"To make the analysis pessimistic so the real cost is always lower\" option fails because it names the wrong mechanism for this algorithm-research case: To make the analysis pessimistic so the real cost is always lower."
    },
    {
      "question": "An experiment shows that doubling the input size quadruples the measured running time. What does this say about an O(n log n) claim for the algorithm?",
      "options": [
        "It confirms the O(n log n) analysis, since doubling n always quadruples the time",
        "It reveals the claim is wrong; quadrupling on a size doubling points to a hidden O(n^2) step",
        "It says nothing, because running time and asymptotic cost are unrelated"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It reveals the claim is wrong; quadrupling on a size doubling points to a hidden O(n^2) step. The tempting \"It confirms the O(n log n) analysis, since doubling n always quadruples the time\" option fails because it names the wrong mechanism for this algorithm-research case: It confirms the O(n log n) analysis, since doubling n always quadruples the time."
    },
    {
      "question": "For the decision-tree lower bound, why must the tree have at least n! leaves?",
      "options": [
        "Because each comparison has two outcomes, so the tree must be a complete binary tree",
        "Because the algorithm must be able to output every one of the n! possible orderings of the input, and each ordering needs its own leaf",
        "Because n! is the number of comparisons the algorithm performs"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: the algorithm must be able to output every one of the n! possible orderings of the input, and each ordering needs its own leaf. The tempting \"Because each comparison has two outcomes, so the tree must be a complete binary tree\" option fails because it names the wrong mechanism for this algorithm-research case: each comparison has two outcomes, so the tree must be a complete binary tree."
    }
  ],
  "a3-security-audit": [
    {
      "question": "In the graph model of an audit, what does applying a mitigation do?",
      "options": [
        "Adds a new asset node so the attacker has more to defend",
        "Cuts an edge so any attack path that depended on that transition disappears",
        "Increases the likelihood score of every remaining path"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Cuts an edge so any attack path that depended on that transition disappears. The tempting \"Adds a new asset node so the attacker has more to defend\" option fails because it names the wrong mechanism for this security-audit case: Adds a new asset node so the attacker has more to defend."
    },
    {
      "question": "An audit report shows every path on the threat model is closed, yet the system is later breached. Why is this consistent?",
      "options": [
        "Closing a path always silently opens an equal number of new paths",
        "A passed audit only proves the modeled assets and entry points are covered, so an unlisted asset stays unprotected",
        "Threat models are decorative and have no bearing on real reachability"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: A passed audit only proves the modeled assets and entry points are covered, so an unlisted asset stays unprotected. The tempting \"Closing a path always silently opens an equal number of new paths\" option fails because it names the wrong mechanism for this security-audit case: Closing a path always silently opens an equal number of new paths."
    },
    {
      "question": "Why does a parameterized query stop an SQL injection like ' OR 1=1 -- ?",
      "options": [
        "It encrypts the grades table so the returned rows are unreadable",
        "It treats the input as data rather than executable query code, so the injected operator never runs",
        "It raises the DREAD impact score above the attacker's threshold"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It treats the input as data rather than executable query code, so the injected operator never runs. The tempting \"It encrypts the grades table so the returned rows are unreadable\" option fails because it names the wrong mechanism for this security-audit case: It encrypts the grades table so the returned rows are unreadable."
    },
    {
      "question": "Risk is scored as R = likelihood × impact. A path has very high impact but near-zero likelihood. How should it rank against a moderate-impact, high-likelihood path?",
      "options": [
        "Always first, because impact alone decides priority",
        "Lower, because the product collapses when one factor is near zero",
        "Tied, because both contain a high factor"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Lower, because the product collapses when one factor is near zero. The tempting \"Always first, because impact alone decides priority\" option fails because it names the wrong mechanism for this security-audit case: Always first, because impact alone decides priority."
    },
    {
      "question": "You grant the attacker a valid login during the audit. What changes in the analysis?",
      "options": [
        "The asset set shrinks because logged-in users are trusted",
        "Paths that required authentication open, so the reachable asset set grows and mitigations shift toward authorization checks",
        "Nothing, because authentication is unrelated to attack paths"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Paths that required authentication open, so the reachable asset set grows and mitigations shift toward authorization checks. The tempting \"The asset set shrinks because logged-in users are trusted\" option fails because it names the wrong mechanism for this security-audit case: The asset set shrinks because logged-in users are trusted."
    },
    {
      "question": "Why can closing every single-edge path still leave the system exploitable?",
      "options": [
        "Single-edge fixes corrupt the asset list automatically",
        "An attacker can chain two individually low-risk paths into one reachable high-risk exploit that per-path scoring missed",
        "Edge cuts always regenerate after deployment"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: An attacker can chain two individually low-risk paths into one reachable high-risk exploit that per-path scoring missed. The tempting \"Single-edge fixes corrupt the asset list automatically\" option fails because it names the wrong mechanism for this security-audit case: Single-edge fixes corrupt the asset list automatically."
    },
    {
      "question": "What is the role of an 'asset' in the first-principles model of the audit?",
      "options": [
        "Any line of source code in the application",
        "Data or capability with value, like a password table or admin access, that paths are traced toward",
        "The attacker's controlled input that starts a path"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Data or capability with value, like a password table or admin access, that paths are traced toward. The tempting \"Any line of source code in the application\" option fails because it names the wrong mechanism for this security-audit case: Any line of source code in the application."
    }
  ],
  "a4-ml-evaluation": [
    {
      "question": "A classifier reports 95% accuracy on a dataset where 95% of examples are the negative class. Why does this number tell you almost nothing about model quality?",
      "options": [
        "Because accuracy is only valid when the test set is larger than the training set",
        "Because a model that always predicts the majority class hits that same accuracy while catching zero positives, so the base rate, not skill, produces the score",
        "Because accuracy is undefined whenever the classes are imbalanced"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: a model that always predicts the majority class hits that same accuracy while catching zero positives, so the base rate, not skill, produces the score. The tempting \"Because accuracy is only valid when the test set is larger than the training set\" option fails because it names the wrong mechanism for this ML-evaluation case: accuracy is only valid when the test set is larger than the training set."
    },
    {
      "question": "What does precision = TP/(TP+FP) actually measure?",
      "options": [
        "Of all the examples the model flagged as positive, the fraction that truly are positive",
        "Of all the truly positive examples, the fraction the model caught",
        "The overall fraction of predictions the model got right across both classes"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: Of all the examples the model flagged as positive, the fraction that truly are positive. The tempting \"Of all the truly positive examples, the fraction the model caught\" option fails because it names the wrong mechanism for this ML-evaluation case: Of all the truly positive examples, the fraction the model caught."
    },
    {
      "question": "A fraud-detection system and a spam filter both classify into two classes. Why might the fraud detector be tuned for recall while the spam filter is tuned for precision?",
      "options": [
        "Recall is always the better metric for security tasks regardless of cost",
        "Missing a fraud (a false negative) is far more costly than a false alarm, while a spam filter wrongly trashing real mail (a false positive) is the costlier error, and the dominant error cost picks the metric",
        "Fraud data is balanced while spam data is imbalanced, which forces different metrics"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Missing a fraud (a false negative) is far more costly than a false alarm, while a spam filter wrongly trashing real mail (a false positive) is the costlier error, and the dominant error cost picks the metric. The tempting \"Recall is always the better metric for security tasks regardless of cost\" option fails because it names the wrong mechanism for this ML-evaluation case: Recall is always the better metric for security tasks regardless of cost."
    },
    {
      "question": "You shift a test set from a balanced 50/50 class split toward 95% one class without changing the model. What typically happens to accuracy versus recall on the minority class?",
      "options": [
        "Both accuracy and minority-class recall rise together",
        "Accuracy can rise because predicting the majority class wins more often, while minority-class recall can fall sharply",
        "Neither changes, because the model itself was not retrained"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Accuracy can rise because predicting the majority class wins more often, while minority-class recall can fall sharply. The tempting \"Both accuracy and minority-class recall rise together\" option fails because it names the wrong mechanism for this ML-evaluation case: Both accuracy and minority-class recall rise together."
    },
    {
      "question": "A model posts an AUC of 0.95. Why is that not sufficient evidence that it is ready to deploy?",
      "options": [
        "AUC above 0.9 always guarantees deployment readiness",
        "AUC summarizes ranking quality across thresholds but says nothing about calibration or about a subgroup the model may fail on, so an aggregate score can hide per-slice failure",
        "AUC only measures training-set performance, never held-out performance"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: AUC summarizes ranking quality across thresholds but says nothing about calibration or about a subgroup the model may fail on, so an aggregate score can hide per-slice failure. The tempting \"AUC above 0.9 always guarantees deployment readiness\" option fails because it names the wrong mechanism for this ML-evaluation case: AUC above 0.9 always guarantees deployment readiness."
    },
    {
      "question": "What does it mean for a classifier to be well calibrated?",
      "options": [
        "Its accuracy equals its AUC on the test set",
        "Among the predictions it makes with confidence p, about a fraction p of them are correct",
        "It produces the same prediction every time it sees the same input"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Among the predictions it makes with confidence p, about a fraction p of them are correct. The tempting \"Its accuracy equals its AUC on the test set\" option fails because it names the wrong mechanism for this ML-evaluation case: Its accuracy equals its AUC on the test set."
    },
    {
      "question": "Given a confusion matrix with TP = 40, FP = 20, FN = 10, TN = 930, what is the recall?",
      "options": [
        "40/(40+20) = 0.67",
        "40/(40+10) = 0.80",
        "(40+930)/1000 = 0.97"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: 40/(40+10) = 0.80. The tempting \"40/(40+20) = 0.67\" option fails because it names the wrong mechanism for this ML-evaluation case: 40/(40+20) = 0.67."
    }
  ],
  "a5-product-engineering": [
    {
      "question": "Why does a weak or vague requirement damage every later stage of the pipeline?",
      "options": [
        "Because the design, code, and metrics are all chosen to satisfy the requirement, so a wrong requirement makes correct work solve the wrong problem.",
        "Because vague requirements always make the code compile more slowly.",
        "Because observability tools refuse to run without an exact requirement string."
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: the design, code, and metrics are all chosen to satisfy the requirement, so a wrong requirement makes correct work solve the wrong problem. The tempting \"Because vague requirements always make the code compile more slowly.\" option fails because it names the wrong mechanism for this product-engineering case: vague requirements always make the code compile more slowly."
    },
    {
      "question": "In the registration tool, the requirements 'serve 200 concurrent users fast' and 'never oversell a class' conflict. What does that conflict represent?",
      "options": [
        "A bug in the database that more memory would fix.",
        "A design tradeoff: caching seat counts is fast but can oversell, while checking on every click is safe but slow, so you cannot maximize both at once.",
        "A sign the requirements were written incorrectly and should be deleted."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: A design tradeoff: caching seat counts is fast but can oversell, while checking on every click is safe but slow, so you cannot maximize both at once. The tempting \"A bug in the database that more memory would fix.\" option fails because it names the wrong mechanism for this product-engineering case: A bug in the database that more memory would fix."
    },
    {
      "question": "Why does the build-it-yourself project ask you to check that the tradeoff disappears at one user?",
      "options": [
        "Because single-user code is the only code worth shipping.",
        "Because a real engineering tradeoff is driven by scale or concurrency; if the conflict survives at one user, it was a plain bug, not a tradeoff.",
        "Because one user generates the most observability data."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: a real engineering tradeoff is driven by scale or concurrency; if the conflict survives at one user, it was a plain bug, not a tradeoff. The tempting \"Because single-user code is the only code worth shipping.\" option fails because it names the wrong mechanism for this product-engineering case: single-user code is the only code worth shipping."
    },
    {
      "question": "An on-call engineer sees every dashboard green yet users report errors. What does this reveal about observability?",
      "options": [
        "The dashboards are broken and must be rebuilt from scratch.",
        "Green dashboards prove the chosen signals stayed in range, not that the product works; an unmeasured failure mode stays invisible.",
        "Users are mistaken, because metrics never miss real failures."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Green dashboards prove the chosen signals stayed in range, not that the product works; an unmeasured failure mode stays invisible. The tempting \"The dashboards are broken and must be rebuilt from scratch.\" option fails because it names the wrong mechanism for this product-engineering case: The dashboards are broken and must be rebuilt from scratch."
    },
    {
      "question": "The module compares the product pipeline to a compiler's stages. What does the design (intermediate representation) stage fix?",
      "options": [
        "The exact CPU instructions the product will run.",
        "The structure and tradeoffs, so a defect introduced there propagates downstream unless a later stage catches it.",
        "The final user-facing color scheme of the interface."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: The structure and tradeoffs, so a defect introduced there propagates downstream unless a later stage catches it. The tempting \"The exact CPU instructions the product will run.\" option fails because it names the wrong mechanism for this product-engineering case: The exact CPU instructions the product will run."
    },
    {
      "question": "A new requirement says registration must survive a server crash mid-write. Why does the cache-first design that was fastest now become wrong?",
      "options": [
        "Because caching is always slower than writing to disk.",
        "Because a crash loses the uncommitted seat grant, so the tradeoff flips toward write-through and the needed signal shifts to a durable event log.",
        "Because crashes only happen to designs that use a database."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: a crash loses the uncommitted seat grant, so the tradeoff flips toward write-through and the needed signal shifts to a durable event log. The tempting \"Because caching is always slower than writing to disk.\" option fails because it names the wrong mechanism for this product-engineering case: caching is always slower than writing to disk."
    },
    {
      "question": "What is the role of a design contract that lists inputs, invariants, the tolerated failure mode, and the watched metric?",
      "options": [
        "It replaces the need to write any code or tests.",
        "It makes the accepted risk explicit by naming which invariant each tradeoff relaxes, instead of leaving that risk hidden.",
        "It guarantees the product can never fail in production."
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: It makes the accepted risk explicit by naming which invariant each tradeoff relaxes, instead of leaving that risk hidden. The tempting \"It replaces the need to write any code or tests.\" option fails because it names the wrong mechanism for this product-engineering case: It replaces the need to write any code or tests."
    }
  ],
  "a6-final-project": [
    {
      "question": "Why must a final-project proposal state a claim with a number in it rather than a topic like \"build a chat app\"?",
      "options": [
        "Because numbers make the report look more rigorous to a grader",
        "Because only a measurable bar lets a single failing measurement disprove the claim, which is what makes it defensible",
        "Because a topic cannot be turned into code without a numeric specification"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: only a measurable bar lets a single failing measurement disprove the claim, which is what makes it defensible. The tempting \"Because numbers make the report look more rigorous to a grader\" option fails because it names the wrong mechanism for this final-project case: numbers make the report look more rigorous to a grader."
    },
    {
      "question": "A team logs one demo run of their scraper finishing in 22 seconds and presents it as proof the tool is fast. What is the flaw in reading that as a defense?",
      "options": [
        "A single run does not establish behavior across the input scales the claim covers, so it overstates what the evidence shows",
        "Twenty-two seconds is too slow to count as fast for any catalog",
        "Demos cannot be used as evidence in a capstone defense"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it identifies the operative mechanism: A single run does not establish behavior across the input scales the claim covers, so it overstates what the evidence shows. The tempting \"Twenty-two seconds is too slow to count as fast for any catalog\" option fails because it names the wrong mechanism for this final-project case: Twenty-two seconds is too slow to count as fast for any catalog."
    },
    {
      "question": "In the acceptance-contract tool, what does the predicate pass(result) = true or false represent?",
      "options": [
        "A summary of how much effort the team spent during the term",
        "A check, fixed before the build, that a grader can run against the evidence to decide accept or reject",
        "The probability that the project will receive a passing grade"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: A check, fixed before the build, that a grader can run against the evidence to decide accept or reject. The tempting \"A summary of how much effort the team spent during the term\" option fails because it names the wrong mechanism for this final-project case: A summary of how much effort the team spent during the term."
    },
    {
      "question": "A latency claim passes at 10,000 tracks but the same code is run at 10 million tracks. Why does the original evidence no longer defend the claim?",
      "options": [
        "The code changes when the input grows, so it is a different project",
        "Evidence holds only at the scale it was measured; a shift in input scale can move the result past the bar, requiring a new measurement",
        "Larger inputs always fail, so no measurement is needed"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Evidence holds only at the scale it was measured; a shift in input scale can move the result past the bar, requiring a new measurement. The tempting \"The code changes when the input grows, so it is a different project\" option fails because it names the wrong mechanism for this final-project case: The code changes when the input grows, so it is a different project."
    },
    {
      "question": "Why does dropping the measurable bar and keeping only \"make it fast\" turn the defense into opinion?",
      "options": [
        "Because graders prefer numeric claims over qualitative ones as a matter of style",
        "Because with no bar, no run can pass or fail, so the evidence cannot decide the claim either way",
        "Because speed cannot be measured without specialized profiling tools"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: with no bar, no run can pass or fail, so the evidence cannot decide the claim either way. The tempting \"Because graders prefer numeric claims over qualitative ones as a matter of style\" option fails because it names the wrong mechanism for this final-project case: graders prefer numeric claims over qualitative ones as a matter of style."
    },
    {
      "question": "Which of the four first-principles primitives tells you specifically where a passing result stops holding?",
      "options": [
        "The scope contract, because it names inputs and outputs",
        "The milestone plan, because it orders the work",
        "The failure analysis, because it marks the input or scale changes that void the claim"
      ],
      "answer": 2,
      "explanation": "The correct option is right because it identifies the operative mechanism: The failure analysis, because it marks the input or scale changes that void the claim. The tempting \"The scope contract, because it names inputs and outputs\" option fails because it names the wrong mechanism for this final-project case: The scope contract, because it names inputs and outputs."
    },
    {
      "question": "The stretch task asks you to add a second acceptance bar that trades against the first, such as memory against latency. What does defending the point you chose on that tradeoff curve require?",
      "options": [
        "Showing that both bars can be maximized at the same time with no cost",
        "Justifying why your chosen balance is the right operating point given the two competing measurements",
        "Removing one of the two bars so a single predicate decides the claim"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it identifies the operative mechanism: Justifying why your chosen balance is the right operating point given the two competing measurements. The tempting \"Showing that both bars can be maximized at the same time with no cost\" option fails because it names the wrong mechanism for this final-project case: Showing that both bars can be maximized at the same time with no cost."
    }
  ]
};
