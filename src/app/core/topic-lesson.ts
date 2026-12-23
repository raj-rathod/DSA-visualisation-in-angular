import { DsaTopic } from './visualizer.models';

export interface TopicLesson {
  definition: string;
  mentalModel: string;
  steps: string[];
  example: string;
  applications: string[];
  pitfalls: string[];
  complexity: string;
}

const ALGORITHM_DETAILS: Record<string, Pick<TopicLesson, 'definition' | 'steps' | 'mentalModel'>> = {
  'bubble-sort': {
    definition: 'Bubble sort repeatedly compares neighboring values and swaps an out-of-order pair. Each full pass moves the largest remaining value to the end of the unsorted region.',
    mentalModel: 'Treat the array as a line of neighbors. A value can move right only when it wins a local comparison.',
    steps: ['Start at the first adjacent pair.', 'Compare the pair and swap it when left is greater than right.', 'Continue to the end of the unsorted portion.', 'Repeat passes; the sorted suffix grows by one each time.'],
  },
  'selection-sort': {
    definition: 'Selection sort grows a sorted prefix by locating the smallest remaining value and placing it at the next open position.',
    mentalModel: 'Each pass asks one question: where is the minimum among the values not yet placed?',
    steps: ['Mark the first unsorted position.', 'Scan the remaining suffix to find its minimum.', 'Swap that minimum into the marked position.', 'Advance the boundary and repeat.'],
  },
  'insertion-sort': {
    definition: 'Insertion sort maintains a sorted prefix and inserts each next value into its correct position within that prefix.',
    mentalModel: 'Like sorting cards in your hand: take one card and shift larger cards right until it fits.',
    steps: ['Assume the first value is sorted.', 'Take the next value as the key.', 'Shift larger prefix values one position to the right.', 'Place the key in the gap and continue.'],
  },
  'merge-sort': {
    definition: 'Merge sort divides a sequence into smaller halves, sorts each half recursively, and merges the sorted halves.',
    mentalModel: 'Divide until each piece is trivially sorted, then combine neighboring sorted pieces in order.',
    steps: ['Split the current range into two halves.', 'Recursively sort both halves.', 'Compare the fronts of both halves.', 'Copy the smaller front into the merged range until all values are combined.'],
  },
  'quick-sort': {
    definition: 'Quick sort partitions a range around a pivot so smaller values are placed before it and larger values after it, then recursively sorts both sides.',
    mentalModel: 'A pivot creates a boundary: after partitioning, it is in its final sorted position.',
    steps: ['Choose a pivot from the current range.', 'Scan values and move those no greater than the pivot to the left.', 'Place the pivot at the boundary.', 'Repeat independently on the left and right ranges.'],
  },
  'binary-search': {
    definition: 'Binary search locates a value in a sorted sequence by comparing against the midpoint and discarding the half that cannot contain the answer.',
    mentalModel: 'Keep a closed candidate interval; every comparison cuts its size roughly in half.',
    steps: ['Set left and right to the candidate range.', 'Compute the midpoint without leaving the range.', 'Return if the midpoint matches the target.', 'Otherwise keep only the half that can still contain it.'],
  },
  'search-matrix': {
    definition: 'For a matrix sorted across rows and columns, start at the top-right corner. Each comparison removes one full row or column from consideration.',
    mentalModel: 'From the top-right, moving left makes values smaller and moving down makes values larger.',
    steps: ['Start at row 0 and the last column.', 'If the current value matches, return its coordinates.', 'If it is too large, move left.', 'If it is too small, move down; stop when outside the matrix.'],
  },
  'linked-list-cycle': {
    definition: 'Floyd’s cycle-detection algorithm moves a slow pointer by one link and a fast pointer by two. If a cycle exists, the pointers eventually meet.',
    mentalModel: 'On a loop, the faster runner gains one node per step and must catch the slower runner.',
    steps: ['Initialize both pointers at the head.', 'Advance slow by one link and fast by two.', 'If fast reaches the end, the list is acyclic.', 'If the pointers meet, a cycle exists.'],
  },
  'graph-bfs': {
    definition: 'Breadth-first search explores a graph in layers from a start vertex using a FIFO queue. This visualization covers the BFS runner; the A2Z catalog groups it with DFS, topological sorting, disjoint sets, and shortest-path topics.',
    mentalModel: 'A wave expands from the source: all distance-1 vertices are visited before distance-2 vertices.',
    steps: ['Mark the start as discovered and enqueue it.', 'Dequeue the next vertex and process it.', 'Enqueue each undiscovered neighbor and mark it immediately.', 'Stop when the queue is empty or the goal is found.'],
  },
  'dijkstra': {
    definition: 'Dijkstra’s algorithm finds shortest paths from one source when every edge weight is non-negative. It repeatedly finalizes the unvisited vertex with the smallest tentative distance.',
    mentalModel: 'Once the cheapest frontier distance is selected, no later route can improve it when weights are non-negative.',
    steps: ['Set the source distance to zero and others to infinity.', 'Select the unvisited vertex with the smallest known distance.', 'Relax each outgoing edge using distance-to-current plus edge weight.', 'Finalize the vertex and continue until no reachable vertex remains.'],
  },
  'bellman-ford': {
    definition: 'Bellman–Ford computes single-source shortest paths by relaxing every edge repeatedly. It supports negative edge weights and can detect reachable negative cycles.',
    mentalModel: 'After pass k, every shortest route that uses at most k edges has had a chance to propagate.',
    steps: ['Initialize the source to zero and all other distances to infinity.', 'For each pass, inspect every edge and improve its destination if possible.', 'Repeat at most V−1 passes.', 'One more improving pass indicates a reachable negative cycle.'],
  },
  'floyd-warshall': {
    definition: 'Floyd–Warshall computes shortest paths between every pair of vertices by considering each vertex as an intermediate stop.',
    mentalModel: 'At stage k, ask whether routing i → k → j is shorter than the best route known from i to j.',
    steps: ['Initialize the distance matrix from direct edges.', 'Choose an intermediate vertex k.', 'For every pair (i, j), compare direct distance with i→k plus k→j.', 'Repeat for every possible intermediate vertex.'],
  },
  'fibonacci': {
    definition: 'The Fibonacci recurrence defines each value as the sum of the two preceding values. This trace uses bottom-up tabulation, storing solved values in order so each subproblem is computed once; the catalog also groups factorial as a recursion example.',
    mentalModel: 'Build a table from known base cases; every new cell depends only on the two cells immediately before it.',
    steps: ['Set F(0)=0 and F(1)=1.', 'For each i from 2 through n, compute F(i)=F(i−1)+F(i−2).', 'Keep prior results available in the table.', 'Read F(n) as the answer.'],
  },
  'knapsack': {
    definition: 'The 0/1 knapsack problem chooses each item at most once to maximize total value without exceeding a capacity.',
    mentalModel: 'For each item and capacity, compare skipping it with taking it plus the best solution for the remaining capacity.',
    steps: ['Initialize best value to zero for every capacity.', 'Process one item at a time.', 'For each capacity that fits it, compare take versus skip.', 'Use a descending capacity loop for one-dimensional 0/1 DP so an item is not reused.'],
  },
  'lcs': {
    definition: 'The longest common subsequence is the longest sequence appearing in two strings in the same relative order, without requiring adjacent characters.',
    mentalModel: 'A matching character extends the diagonal subproblem; a mismatch inherits the better result from above or left.',
    steps: ['Create a table for every prefix pair, including empty prefixes.', 'Initialize the empty-prefix row and column to zero.', 'On a character match, add one to the diagonal cell.', 'Otherwise take the maximum of the cell above and the cell to the left.'],
  },
  'prefix-sum': {
    definition: 'A prefix sum stores cumulative totals: prefix[i] is the sum of the input from index 0 through i. A range sum can then be answered by subtracting two prefix totals.',
    mentalModel: 'Pay the cost of one left-to-right preprocessing pass so later range queries become a constant-time subtraction.',
    steps: ['Initialize a running total to zero.', 'Read each input value from left to right.', 'Add the value to the running total and store that total at the same index.', 'For an inclusive range [left, right], subtract prefix[left − 1] from prefix[right], using zero when left is 0.'],
  },
  'kadane': {
    definition: 'Kadane’s algorithm finds the maximum-sum contiguous subarray in one pass by deciding at each value whether to extend the current segment or start a new one.',
    mentalModel: 'A negative running prefix can only hurt a future segment, so discard it and restart at the next value.',
    steps: ['Initialize the current and best sums from the first value.', 'At each next value, compare starting fresh with extending the current segment.', 'Update the best sum and remember the segment boundaries.', 'Return the best segment after the scan.'],
  },
  'dutch-national-flag': {
    definition: 'The Dutch National Flag algorithm partitions values 0, 1, and 2 in one pass using three regions: values below low are zero, values between low and mid are one, and values above high are two.',
    mentalModel: 'The mid pointer examines unknown values; low and high mark the boundaries of values already classified.',
    steps: ['Initialize low and mid at the start, and high at the end.', 'When nums[mid] is 0, swap it with low, then advance both low and mid.', 'When it is 1, advance mid.', 'When it is 2, swap it with high and move high left without advancing mid.'],
  },
  'merge-intervals': {
    definition: 'Merge intervals combines overlapping ranges into a compact set of non-overlapping intervals by sorting them by start and extending the most recent output interval when ranges overlap.',
    mentalModel: 'After sorting, only the last merged interval can overlap the next interval.',
    steps: ['Sort intervals by their start coordinate.', 'Add the first interval to the output.', 'For each next interval, compare its start with the last output end.', 'Extend the last interval on overlap; otherwise append a new interval.'],
  },
  'rotate-matrix': {
    definition: 'A clockwise 90-degree rotation moves each matrix cell at row r and column c to row c and column n−1−r. A square matrix can be rotated in place by cycling four cells at a time.',
    mentalModel: 'Each four-cell cycle moves the top edge to the right edge, right to bottom, bottom to left, and left to top.',
    steps: ['Process the matrix one concentric layer at a time.', 'Choose a position on the top edge and its three corresponding cells.', 'Save one value, then rotate the four values around the cycle.', 'Move along the layer and continue inward.'],
  },
  'binary-search-answer': {
    definition: 'Binary search on the answer searches a monotonic range of candidate answers rather than an array. A feasibility predicate decides whether a candidate is sufficient.',
    mentalModel: 'If a candidate works, all larger or smaller candidates may also work; monotonicity lets each test discard half the range.',
    steps: ['Establish the smallest and largest possible answers.', 'Test the midpoint with a feasibility predicate.', 'If feasible, record it and search for a better candidate on the appropriate side.', 'If infeasible, discard that side and continue until the range closes.'],
  },
  'anagram-palindrome': {
    definition: 'An anagram check compares character counts (or sorted characters) in two strings. A palindrome check compares a string with its reverse or compares matching characters from both ends.',
    mentalModel: 'Anagrams preserve the multiset of characters; palindromes preserve character order under reversal.',
    steps: ['Normalize strings consistently, for example by case and punctuation.', 'Count or sort characters in both strings to test anagram equality.', 'For palindrome testing, compare characters at mirrored positions.', 'Stop at the first mismatch or when the two pointers meet.'],
  },
  'subsets': {
    definition: 'Subset generation enumerates every selection of elements from an input set. Backtracking builds a partial subset and recursively considers later elements, producing 2ⁿ subsets.',
    mentalModel: 'At each element, branch into two choices: include it or leave it out.',
    steps: ['Start with an empty partial subset.', 'Record the current partial subset as one valid result.', 'Choose a remaining element and add it.', 'Recurse from the next position, then remove the element to explore other choices.'],
  },
  'permutations': {
    definition: 'Permutation generation lists every ordering of the input elements. Backtracking selects one unused element for each position until the ordering is complete.',
    mentalModel: 'A path through the decision tree is one ordering; each depth fills one more position.',
    steps: ['Start with an empty ordering and all elements unused.', 'Choose one unused element and append it.', 'Recurse to fill the next position.', 'When all positions are filled, record the ordering, then undo the choice.'],
  },
  'power-set-mask': {
    definition: 'A bitmask represents a subset by using bit i to indicate whether input element i is selected. Iterating masks from 0 to 2ⁿ−1 enumerates the power set.',
    mentalModel: 'Each integer is a row of yes/no decisions, one binary digit per input element.',
    steps: ['Create masks from zero through 2ⁿ−1.', 'Inspect bit i of each mask.', 'Include element i when that bit is set.', 'Record the constructed subset for each mask.'],
  },
  'next-greater': {
    definition: 'The next-greater-element algorithm finds, for each position, the first value to its right that is larger. A decreasing monotonic stack keeps unresolved indexes in order.',
    mentalModel: 'When a larger value arrives, it resolves every smaller unresolved value at the top of the stack.',
    steps: ['Initialize every answer to “not found” and an empty stack of indexes.', 'Scan values from left to right.', 'While the current value exceeds the value at the stack top, assign it as that index’s answer.', 'Push the current index; remaining indexes have no greater value to their right.'],
  },
  'sliding-window': {
    definition: 'A sliding window maintains a contiguous range while moving across an array. For a fixed-size window, the next sum is computed by adding the entering value and removing the value that leaves.',
    mentalModel: 'Reuse almost all work from the previous range instead of recomputing every window from scratch.',
    steps: ['Choose a valid window size.', 'Accumulate values until the first full window is formed.', 'Record its metric, such as sum or count.', 'Slide one position by adding the new right value and removing the old left value.'],
  },
  'top-k': {
    definition: 'The Top K problem selects the k largest values from a collection. A size-k min-heap keeps the smallest currently selected value at its root, allowing efficient replacement.',
    mentalModel: 'Keep only the best k candidates; the heap root is the weakest candidate that can be replaced.',
    steps: ['Create an empty min-heap.', 'Insert values until the heap contains k elements.', 'For each later value, compare it with the heap minimum.', 'Replace the minimum only when the new value is larger; the heap then contains the top k.'],
  },
  'jump-game': {
    definition: 'In Jump Game, each array value is the maximum forward distance from that index. A greedy scan tracks the farthest index reachable so far.',
    mentalModel: 'As long as the current index is within the reachable frontier, it can extend that frontier.',
    steps: ['Set the farthest reachable index to zero.', 'Scan indexes from left to right.', 'If an index is beyond the frontier, the end is unreachable.', 'Otherwise extend the frontier to max(farthest, index + jump length).'],
  },
  'tree-traversal': {
    definition: 'Tree traversal visits all nodes according to a defined order: preorder (root-left-right), inorder (left-root-right), postorder (left-right-root), or level order (breadth first). This runner returns all four traversal orders.',
    mentalModel: 'Depth-first traversals differ in when the root is visited relative to its children; level order instead processes nodes by depth.',
    steps: ['Start from the root.', 'For preorder, record the node before visiting children.', 'For inorder, record between left and right; for postorder, record after both.', 'For level order, use a FIFO queue and append children left to right.'],
  },
  'lis': {
    definition: 'The longest increasing subsequence (LIS) is the longest subsequence whose values strictly increase; its elements need not be adjacent. This A2Z runner visualizes LIS within a broader dynamic-programming topic.',
    mentalModel: 'For each value, extend the best subsequence ending at any earlier, smaller value.',
    steps: ['Initialize dp[i] to 1 because each value forms a subsequence by itself.', 'For each index i, inspect every earlier index j.', 'When nums[j] < nums[i], consider dp[j] + 1 for dp[i].', 'The largest dp value is the LIS length.'],
  },
  'trie': {
    definition: 'A trie is a rooted tree in which edges represent characters or bits and paths represent prefixes. It supports lookup proportional to the queried key length rather than the number of stored keys.',
    mentalModel: 'Keys with a shared prefix share the same path from the root.',
    steps: ['Begin at the root.', 'Follow or create the child edge for each next character or bit.', 'Mark the final node as an end of a stored key when inserting.', 'For lookup, verify every edge and the end-of-key marker as required.'],
  },
  'trie-prefix': {
    definition: 'A trie prefix lookup checks whether a query string is the prefix of at least one stored word by following one character edge at a time from the root.',
    mentalModel: 'A successful path proves a prefix exists; a terminal-word marker is only needed when checking for a complete word.',
    steps: ['Start at the trie root.', 'For each query character, follow the matching child edge.', 'If an edge is missing, no stored word has that prefix.', 'If every character is consumed, the query is a valid prefix; separately check a terminal marker for an exact word.'],
  },
  'kmp': {
    definition: 'Knuth–Morris–Pratt finds a pattern in text in linear time by preprocessing the pattern’s longest proper prefix that is also a suffix (LPS) at each position. This trace covers KMP; the A2Z chapter groups it with Z-function, Rabin–Karp, and Manacher.',
    mentalModel: 'After a mismatch, reuse the matched prefix information instead of moving the text pointer backward.',
    steps: ['Build the LPS table for the pattern.', 'Compare the current text and pattern characters.', 'Advance both indexes on a match.', 'On mismatch, use the previous LPS value to shift the pattern; report when the full pattern matches.'],
  },
  'sieve': {
    definition: 'The Sieve of Eratosthenes finds every prime up to n by starting with all candidates and crossing out multiples of each remaining prime. This topic’s trace visualizes the sieve; the catalog groups it with GCD as a number-theory chapter.',
    mentalModel: 'A composite number has a smaller prime factor, so its multiples are eliminated when that factor is processed.',
    steps: ['Mark numbers from 2 through n as candidate primes.', 'Take the next number still marked prime.', 'Cross out its multiples starting at its square.', 'Continue through primes up to √n; remaining marked numbers are prime.'],
  },
  'frequency': {
    definition: 'A frequency map counts how many times each distinct value occurs. Each input item updates one counter keyed by that value.',
    mentalModel: 'Convert a sequence into a lookup table from value to occurrence count.',
    steps: ['Start with an empty map.', 'Read each value in the input.', 'Increment that value’s counter, initializing it to zero if needed.', 'Use the map to answer membership, frequency, or majority-related questions.'],
  },
  'n-queens': {
    definition: 'N-Queens places n queens on an n×n chessboard so no pair shares a row, column, or diagonal. Backtracking places one queen per row and abandons conflicting partial boards.',
    mentalModel: 'A partial board is valid only when every placed queen is mutually non-attacking.',
    steps: ['Start at the first row.', 'Try each column not occupied by a queen or either diagonal.', 'Place a queen and recurse to the next row.', 'If no column works, remove the previous queen and try the next choice.'],
  },
  'sudoku': {
    definition: 'A Sudoku solver fills empty cells so each row, column, and 3×3 box contains digits 1 through 9 exactly once. Backtracking tests candidates and reverses choices that lead to a contradiction.',
    mentalModel: 'Every placement narrows future choices; an invalid branch is undone rather than carried forward.',
    steps: ['Find the next empty cell.', 'Try digits that do not already occur in its row, column, or box.', 'Place a valid digit and recursively solve the remaining board.', 'If the branch fails, clear the cell and try the next candidate.'],
  },
  'z-function': {
    definition: 'The Z-function computes Z[i], the length of the longest substring starting at i that matches a prefix of the whole string. A maintained [left, right] box reuses earlier match information.',
    mentalModel: 'Inside the current match box, begin with a known lower bound; compare only characters beyond it.',
    steps: ['Initialize the Z array and the current match interval.', 'For each index, reuse the mirrored Z value when it lies inside the interval.', 'Extend the match by comparing characters.', 'Update the interval when the new match reaches farther right.'],
  },
  'rabin-karp': {
    definition: 'Rabin–Karp searches for a pattern by comparing rolling hashes of text windows with the pattern hash. A matching hash is verified character-by-character to avoid false matches from collisions.',
    mentalModel: 'Update the window hash in constant time as one character leaves and another enters.',
    steps: ['Compute the pattern hash and the first window hash.', 'Compare hashes for each window of pattern length.', 'Verify the characters when hashes match.', 'Roll the hash forward and record every verified match.'],
  },
  'manacher': {
    definition: 'Manacher’s algorithm finds the longest palindromic substring in linear time by computing palindrome radii in a transformed string and reusing mirrored radii inside the current rightmost palindrome.',
    mentalModel: 'A palindrome’s center mirrors information from the opposite side, avoiding repeated expansion.',
    steps: ['Transform the string so odd and even palindromes use one representation.', 'Maintain the center and right boundary of the rightmost palindrome.', 'Initialize each radius from its mirrored position when possible.', 'Expand around the current center and update the best radius and boundary.'],
  },
  'two-sum': {
    definition: 'The two-pointer two-sum method finds two values with a target sum in a sorted array. If the current pair is too small, move the left pointer up; if it is too large, move the right pointer down.',
    mentalModel: 'Sorted order makes each pointer move eliminate a set of impossible pairs without skipping a valid solution.',
    steps: ['Place one pointer at each end of the sorted array.', 'Add the two pointed-to values.', 'If the sum matches the target, return the pair.', 'Move the left pointer for a small sum or the right pointer for a large sum.'],
  },
  'max-subarray': {
    definition: 'The maximum subarray problem asks for the largest sum over any contiguous segment. Kadane’s recurrence keeps the best segment ending at the current position and the best segment seen overall.',
    mentalModel: 'A segment ending here either starts here or extends the best segment ending one position earlier.',
    steps: ['Initialize the current and global best sums with the first value.', 'For each next value, choose between starting a segment or extending the current segment.', 'Update the global best when the current segment improves it.', 'Return the best sum and, when tracked, its start and end indexes.'],
  },
  'level-order': {
    definition: 'Level-order traversal visits a tree one depth at a time. A FIFO queue preserves the order in which nodes at each level are discovered.',
    mentalModel: 'The queue holds the current level followed by the next level’s children.',
    steps: ['Enqueue the root.', 'Dequeue and visit the front node.', 'Enqueue its existing children from left to right.', 'Repeat until the queue is empty.'],
  },
  'heap-sort': {
    definition: 'Heap sort builds a max-heap, then repeatedly swaps its maximum root with the last element in the heap and restores the heap property.',
    mentalModel: 'The root always contains the largest unsorted value; shrinking the heap places values into a sorted suffix.',
    steps: ['Rearrange the array into a max-heap.', 'Swap the root with the last element in the active heap.', 'Shrink the heap boundary by one.', 'Sift the new root down to restore the max-heap, then repeat.'],
  },
  'counting-sort': {
    definition: 'Counting sort sorts integer keys by counting each value’s frequency, then writing values back in key order. Its cost depends on the input length and key range. The package’s combined Counting/Radix catalog entry currently runs the counting-sort trace.',
    mentalModel: 'Count occurrences instead of comparing pairs of values.',
    steps: ['Find the minimum and maximum key values.', 'Create a frequency count for the key range.', 'Count each input value.', 'Write each key back as many times as it occurs, in order.'],
  },
  'radix-sort': {
    definition: 'Radix sort orders integers one digit or character position at a time using a stable sort at each position, from least significant to most significant (LSD variant).',
    mentalModel: 'A stable pass preserves earlier digit ordering while refining the order by the next digit.',
    steps: ['Find the greatest number of digit positions in the input.', 'Start with the least significant digit.', 'Stably group values by the current digit.', 'Repeat for each more significant digit; the final sequence is sorted.'],
  },
  'legacy-array': {
    definition: 'An array stores elements in indexed positions in contiguous memory. Direct access by index is constant time, while inserting or deleting in the middle usually requires shifting elements.',
    mentalModel: 'The index is an address offset from the beginning of a contiguous block.',
    steps: ['Use an index to access or update one slot.', 'Scan indexes in order to search without an index.', 'Append when capacity allows.', 'Shift later elements when inserting or deleting in the middle.'],
  },
  'legacy-matrix': {
    definition: 'A matrix is a rectangular two-dimensional arrangement of values addressed by a row and a column. Its entries can represent a grid, table, image, or relationship between two indexed sets.',
    mentalModel: 'Each cell is identified by the pair (row, column); row-major storage commonly places each row contiguously.',
    steps: ['Choose a row and column index for each cell.', 'Traverse rows and columns according to the operation.', 'For transformations, map each source coordinate to its destination coordinate.', 'Check dimensions and bounds before reading or writing a cell.'],
  },
  'legacy-stack': {
    definition: 'A stack is a last-in, first-out (LIFO) collection. Its primary operations add an item to the top (push) and remove or inspect the top item (pop/peek).',
    mentalModel: 'Only the newest item is directly available, like a pile of plates.',
    steps: ['Push each incoming item onto the top.', 'Read or remove only the top item.', 'Continue until the requested item is handled or the stack is empty.', 'Use the stack state to model nested work or reverse order.'],
  },
  'legacy-queue': {
    definition: 'A queue is a first-in, first-out (FIFO) collection. Enqueue adds an item at the rear; dequeue removes the oldest item from the front.',
    mentalModel: 'Items leave in the same order they arrived, like a line waiting for service.',
    steps: ['Enqueue new values at the rear.', 'Inspect or remove the front value.', 'Advance the front without changing the order of remaining items.', 'Stop when the queue is empty or the operation is complete.'],
  },
  'legacy-linked-list': {
    definition: 'A linked list stores values in nodes connected by references. Unlike an array, its nodes need not occupy adjacent memory, and reaching a position requires following links from a known node.',
    mentalModel: 'Each node knows where the next node is; the head is the entry point to the sequence.',
    steps: ['Start from the head reference.', 'Follow next links to traverse nodes.', 'For insertion or deletion, update neighboring links carefully.', 'Use the tail or a previous-node reference when the operation requires it.'],
  },
  'legacy-tree': {
    definition: 'A tree is a connected, acyclic hierarchical structure with a root and child subtrees. In a binary tree, each node has at most a left and a right child.',
    mentalModel: 'Every non-root node has one parent; recursively, each child roots a smaller tree.',
    steps: ['Begin at the root.', 'Follow child edges to explore descendants.', 'Use a traversal order to visit nodes systematically.', 'A node with no children is a leaf.'],
  },
  'legacy-graph': {
    definition: 'A graph consists of vertices and edges describing relationships. Graphs may be directed or undirected, weighted or unweighted, and may contain cycles or disconnected components.',
    mentalModel: 'Vertices model entities and edges model the relationships or transitions between them.',
    steps: ['Identify the vertices and their edge representation.', 'Choose an adjacency list or matrix suited to the graph.', 'Start from a source and track discovered vertices when traversing.', 'Handle direction, weights, and disconnected components according to the problem.'],
  },
  'legacy-trie': {
    definition: 'A trie (prefix tree) stores strings by sharing nodes along common prefixes. Each root-to-node path spells a prefix, and terminal markers identify complete stored words.',
    mentalModel: 'One edge represents one character; shared prefixes occupy one shared path.',
    steps: ['Start from the root.', 'Follow a child for each character in the word.', 'Create missing child nodes during insertion.', 'Mark the last node as a complete word, not merely a prefix.'],
  },
};

function stepsFor(topic: DsaTopic): string[] {
  const key = topic.runnerKey;
  if (ALGORITHM_DETAILS[key]) return ALGORITHM_DETAILS[key].steps;
  const structureSteps: Record<string, string[]> = {
    'legacy-array': ['Store values at consecutive indexes.', 'Access or update a known position directly by its index.', 'Scan from the first index when searching by value.', 'Shift later values when inserting or removing an element in the middle.'],
    'legacy-matrix': ['Read a cell using its row and column indexes.', 'Traverse the rows and columns needed by the operation.', 'Apply the coordinate mapping for a transform such as rotation.', 'Check row, column, and matrix dimensions before accessing cells.'],
    'legacy-stack': ['Start with an empty stack.', 'Push each incoming value at the top.', 'Pop or inspect only the most recently added value.', 'Repeat until the stack is empty or the operation is complete.'],
    'legacy-queue': ['Start with an empty queue.', 'Enqueue new values at the rear.', 'Dequeue the oldest value from the front.', 'Repeat while preserving arrival order.'],
    'legacy-linked-list': ['Start from the head node.', 'Follow each node’s next reference to traverse.', 'Keep the previous and next references when changing links.', 'Stop at the target node or at a null next reference.'],
    'legacy-tree': ['Start at the root node.', 'Visit each node using a chosen traversal order.', 'Follow child links to explore subtrees.', 'Stop when all reachable nodes have been visited.'],
    'legacy-graph': ['Model vertices and their neighbor relationships.', 'Choose an adjacency list or matrix representation.', 'Traverse from a start vertex while tracking discovered vertices.', 'Account for edge direction, weights, and disconnected components.'],
    'legacy-trie': ['Start from the root.', 'Follow the child edge for each character in the key.', 'Create missing nodes when inserting a key.', 'Mark the final node as a complete word.'],
  };
  if (structureSteps[key]) return structureSteps[key];
  if (topic.pattern.toLowerCase().includes('sliding') || key === 'sliding-window' || key === 'max-subarray') {
    return ['Choose the window boundaries and the invariant the window must maintain.', 'Extend the right boundary to include the next value.', 'Update the running state using only the entering value.', 'When the window violates its rule or reaches its fixed size, remove the left value and record the best result.'];
  }
  if (topic.pattern.toLowerCase().includes('backtrack') || ['subsets', 'permutations', 'n-queens', 'sudoku'].includes(key)) {
    return ['Define the choices available at the current state.', 'Choose one option and update the partial solution.', 'Recurse only when the choice remains valid.', 'Undo the choice before trying the next branch; stop at a complete solution.'];
  }
  if (topic.kind === 'tree' || key.includes('tree')) {
    return ['Choose a traversal order: preorder, inorder, postorder, or breadth-first.', 'Visit the root or dequeue the next node.', 'Process the node and add its children according to the chosen order.', 'Continue until every reachable node has been visited.'];
  }
  if (topic.kind === 'graph') {
    return ['Represent vertices and their outgoing edges.', 'Initialize a frontier with the source and mark it discovered.', 'Choose the next frontier vertex according to the algorithm (queue, stack, or minimum distance).', 'Update neighbors and their state; stop when the frontier is exhausted or the destination is finalized.'];
  }
  if (topic.kind === 'matrix') {
    return ['Identify the row/column invariant or subproblem represented by each cell.', 'Initialize boundaries or base cells before processing.', 'Visit cells in an order that makes their dependencies available.', 'Update the selected cell and inspect the final matrix or target coordinates.'];
  }
  if (topic.kind === 'trie') {
    return ['Start at the root node.', 'For each character or bit, follow the matching child edge.', 'Create a missing edge when inserting, or stop if a lookup edge is absent.', 'At the end, distinguish a full-word match from a prefix match.'];
  }
  if (topic.kind === 'linked-list') {
    return ['Keep references to the current node and any predecessor or look-ahead node needed.', 'Read the next link before changing pointers.', 'Update links or advance pointers one node at a time.', 'Stop at null, the target node, or a repeated node depending on the operation.'];
  }
  if (topic.kind === 'stack' || topic.kind === 'queue') {
    return topic.kind === 'stack'
      ? ['Inspect the current top element.', 'Push new items only at the top.', 'Pop or process the top item before returning to the previous item.', 'Continue until the requested value is found or the stack is empty.']
      : ['Add newly discovered items at the rear.', 'Remove the item at the front for processing.', 'Enqueue eligible neighbors in arrival order.', 'Continue until the queue is empty or the goal is reached.'];
  }
  if (topic.pattern.toLowerCase().includes('binary search')) return ALGORITHM_DETAILS['binary-search'].steps;
  if (topic.pattern.toLowerCase().includes('two pointer')) {
    return ['Place pointers at positions justified by the input order or window invariant.', 'Evaluate the values currently addressed by the pointers.', 'Move one or both pointers so the candidate space shrinks without skipping a valid answer.', 'Stop when the pointers meet, cross, or satisfy the target condition.'];
  }
  return ['Read the input and identify the state that changes from one operation to the next.', 'Initialize the state with the simplest valid base case.', `Apply the ${topic.pattern.toLowerCase()} rule to choose the next transition.`, 'Record the result and repeat until the input is exhausted or the answer is determined.'];
}

export function buildTopicLesson(topic: DsaTopic): TopicLesson {
  const specific = ALGORITHM_DETAILS[topic.runnerKey];
  const definition = specific?.definition ?? `${topic.title}: ${topic.summary}`;
  const mentalModel = specific?.mentalModel ??
    `Treat the summary as the task statement. Track the input, the state the runner updates, and the condition that completes the task.`;
  const steps = stepsFor(topic);
  const example = `The sample above is the input passed to ${topic.title}. Open the studio to follow its trace and observe how each step changes or inspects the state.`;
  const applicationsByKind: Record<string, string[]> = {
    array: ['Searching, ordering, and summarizing collections', 'Processing contiguous ranges and streaming input', 'Building reusable preprocessing data such as prefix sums or frequency counts'],
    matrix: ['Grid and image operations', 'Board puzzles and path problems', 'Dynamic programs indexed by two choices or prefixes'],
    'linked-list': ['Pointer-based sequences and in-place list transformations', 'Cycle detection and safe traversal', 'Implementing queues or memory structures'],
    tree: ['Hierarchical data such as syntax trees and file systems', 'Ordered lookup and range queries', 'Traversal, serialization, and ancestor queries'],
    graph: ['Network reachability and dependency ordering', 'Route planning and connectivity', 'Scheduling, state-space search, and relationship modeling'],
    'dp-table': ['Optimization with overlapping subproblems', 'Sequence comparison and resource allocation', 'Counting or feasibility problems with reusable sub-results'],
    trie: ['Autocomplete and prefix dictionaries', 'Spell checking and routing tables', 'Bitwise prefix search such as maximum-XOR queries'],
    stack: ['Parsing and expression evaluation', 'Undo histories and depth-first exploration', 'Next-greater-element and monotonic-stack patterns'],
    queue: ['Breadth-first search and level-order traversal', 'Task scheduling and buffering', 'FIFO message processing'],
  };
  const pitfallsByKind: Record<string, string[]> = {
    array: ['Check whether the algorithm requires sorted input or non-negative values.', 'Handle empty arrays, duplicates, and boundary indexes explicitly.', 'Do not confuse the active range with the already-processed region.'],
    matrix: ['Validate that rows have consistent lengths when the algorithm requires a rectangular matrix.', 'Keep row and column indexes separate; flattening can introduce off-by-one errors.', 'Confirm whether the algorithm assumes row order, column order, or both.'],
    graph: ['Mark vertices when they enter the frontier to avoid duplicate work.', 'Account for disconnected components when the task requires all vertices.', 'Use the right algorithm for edge weights; Dijkstra is not valid with negative weights.'],
    'dp-table': ['State precisely what each table entry means before writing a recurrence.', 'Initialize base cases and iteration direction carefully.', 'For 0/1 knapsack, iterate capacity downward when compressing to one dimension.'],
    'linked-list': ['Save the next pointer before overwriting links.', 'Handle the head, tail, null, and single-node cases.', 'Avoid advancing a fast pointer before confirming that its next link exists.'],
    tree: ['Distinguish a missing child from a node with a value of zero.', 'Use a visited guard if the input can contain cycles rather than a true tree.', 'Choose traversal order to match the requested output.'],
    trie: ['Represent end-of-word separately from the existence of a path.', 'Normalize case and alphabet consistently.', 'Remember that memory is proportional to stored prefixes, not only the number of words.'],
    stack: ['Check empty-stack behavior before popping or peeking.', 'State clearly whether the top is at the beginning or end of the underlying array.', 'For monotonic stacks, be consistent about strict versus non-strict comparisons.'],
    queue: ['Use a real FIFO discipline; removing from the wrong end changes traversal order.', 'Mark graph nodes discovered when enqueued.', 'Handle wrap-around correctly when implementing a fixed-size circular queue.'],
  };
  const applicationsByRunner: Record<string, string[]> = {
    'prefix-sum': ['Constant-time range-sum queries after linear preprocessing', 'Subarray-sum counting with prefix-frequency maps', 'Cumulative totals such as running balances and integral images'],
    kadane: ['Maximum-profit or maximum-score contiguous segments', 'Finding the strongest contiguous signal in a sequence', 'Two-dimensional maximum-submatrix problems when combined with compression'],
    'dutch-national-flag': ['Three-way partitioning by category', 'Quicksort partition strategies with duplicate keys', 'In-place grouping when values belong to a small fixed set'],
    'merge-intervals': ['Calendar and reservation conflict resolution', 'Combining overlapping time or numeric ranges', 'Geometry and range-union operations'],
    'binary-search-answer': ['Minimum capacity or speed that satisfies a constraint', 'Optimization problems with a monotonic feasibility test', 'Finding the first or last boundary where a predicate changes'],
    'next-greater': ['Stock span and temperature wait-time problems', 'Nearest greater or smaller element queries', 'Histogram and monotonic-stack range problems'],
    'sliding-window': ['Fixed-length moving averages and maximum sums', 'Substring or subarray constraints', 'Streaming metrics over the most recent k values'],
    'top-k': ['Ranking search results or popular values', 'Selecting the k largest or most frequent items', 'Maintaining a bounded set of best candidates in a stream'],
    'jump-game': ['Reachability in a one-dimensional state space', 'Minimum jump or farthest-reach variants', 'Greedy feasibility problems over intervals'],
    lis: ['Sequence trend analysis', 'Reducing edit-distance and envelope problems to subsequences', 'Patience sorting and ordering constraints'],
    'power-set-mask': ['Enumerating combinations for small n', 'Subset dynamic programming', 'Representing compact sets of flags or feature choices'],
    kmp: ['Exact substring search in text', 'Searching repeated patterns in streams', 'Prefix-function applications such as periodicity detection'],
    sieve: ['Prime generation for bounded integer ranges', 'Prime-factor and number-theory preprocessing', 'Fast repeated primality queries within a fixed limit'],
    frequency: ['Histograms and duplicate detection', 'Anagram and multiset comparisons', 'Counting events, categories, and values in a stream'],
    'n-queens': ['Constraint-satisfaction search', 'Learning backtracking and pruning', 'Scheduling or placement problems with pairwise conflicts'],
    sudoku: ['Constraint-satisfaction puzzles', 'Search with row, column, and region constraints', 'Backtracking with candidate elimination'],
    'z-function': ['Pattern matching by concatenating pattern and text', 'Finding repeated prefixes and string periods', 'Linear-time prefix matching tasks'],
    'rabin-karp': ['Searching one or many patterns by rolling hash', 'Duplicate substring detection', 'Plagiarism and document fingerprinting'],
    manacher: ['Longest palindromic substring queries', 'Palindrome analysis over a complete string', 'Linear-time string symmetry problems'],
    'two-sum': ['Pair-sum searches in sorted data', 'Finding complementary values with a target constraint', 'Two-pointer patterns on monotonic sequences'],
  };
  const pitfallsByRunner: Record<string, string[]> = {
    'prefix-sum': ['Use the right prefix convention: inclusive versus exclusive indexes.', 'For a range beginning at index zero, do not subtract a nonexistent prefix.', 'Use a wider numeric type if cumulative sums can overflow.'],
    'binary-search-answer': ['The feasibility predicate must be monotonic across the search range.', 'Prove and set valid lower and upper bounds.', 'Choose lower-bound versus upper-bound updates to avoid infinite loops.'],
    'dutch-national-flag': ['After swapping a 2 with the high boundary, inspect the incoming value before advancing mid.', 'The one-pass invariant only applies to the expected categories.', 'Do not advance low independently of the swapped value.'],
    'merge-intervals': ['Sort by interval start before merging.', 'Treat touching endpoints consistently with the problem’s inclusive/exclusive convention.', 'Do not mutate an interval that is still needed elsewhere.'],
    'top-k': ['Clarify whether “top” means largest values, most frequent values, or another ranking.', 'Handle k=0 and k larger than the input length.', 'For a min-heap solution, keep the heap size bounded by k.'],
    'jump-game': ['Only extend reach from positions already reachable.', 'Distinguish reachability from the minimum number of jumps variant.', 'Handle empty or single-element inputs explicitly.'],
    'lis': ['A subsequence is not required to be contiguous.', 'Use `<` for strictly increasing and `<=` for non-decreasing variants.', 'The O(n²) DP and O(n log n) tails approach store different intermediate states.'],
    'kmp': ['Build LPS values using proper prefixes, not the whole pattern.', 'On mismatch, fall back through LPS without skipping possible matches.', 'Handle an empty pattern according to the API contract.'],
    'rabin-karp': ['Verify characters after a hash match because collisions are possible.', 'Normalize negative rolling hashes modulo the chosen modulus.', 'Handle patterns longer than the text and empty patterns explicitly.'],
    'manacher': ['Use distinct sentinels that cannot appear in the input.', 'Translate the transformed-string radius back to original-string lengths carefully.', 'Mirror information only within the current right boundary.'],
    'sieve': ['Begin crossing out multiples at p² because smaller multiples were already handled.', 'Handle n below 2, which has no primes.', 'Allocate memory only for feasible upper bounds.'],
  };
  return {
    definition,
    mentalModel,
    steps,
    example,
    applications: applicationsByRunner[topic.runnerKey] ?? applicationsByKind[topic.kind] ?? applicationsByKind['array'],
    pitfalls: pitfallsByRunner[topic.runnerKey] ?? pitfallsByKind[topic.kind] ?? pitfallsByKind['array'],
    complexity: `${topic.time} time and ${topic.space} auxiliary space are listed for the current approach. Complexity can change with input structure, representation, or implementation details.`,
  };
}
