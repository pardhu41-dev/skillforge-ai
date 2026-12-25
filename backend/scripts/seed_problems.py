"""Idempotent seeder for coding problems.

Usage (from `backend/`):
    python -m scripts.seed_problems
    python -m scripts.seed_problems --file path/to/problems.json

Reads DATABASE_URL from the environment (normalizing `postgres://` and
`postgresql://` to `postgresql+psycopg2://` so psycopg2-binary is used).
Never duplicates existing problems — skips any row whose `slug` already exists.
"""
import argparse
import json
import os
import sys
from pathlib import Path
from typing import Any, Dict, List

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.core.config import normalize_database_url, settings
from app.db.base import Base  # Registers all models including Problem & Submission
from app.models.coding import Problem


STARTER_PROBLEMS: List[Dict[str, Any]] = [
    {
        "slug": "two-sum",
        "title": "Two Sum",
        "difficulty": "Easy",
        "category": "Arrays",
        "tags": ["Array", "Hash Table"],
        "description": (
            "Given an array of integers `nums` and an integer `target`, return indices "
            "of the two numbers such that they add up to `target`. You may assume that "
            "each input has exactly one solution, and you may not use the same element twice."
        ),
        "constraints": [
            "2 <= nums.length <= 10^4",
            "-10^9 <= nums[i] <= 10^9",
            "Only one valid answer exists.",
        ],
        "examples": [
            {"input": "nums = [2, 7, 11, 15], target = 9", "output": "[0, 1]"},
            {"input": "nums = [3, 2, 4], target = 6", "output": "[1, 2]"},
        ],
        "starter_code": {
            "python": "from typing import List\n\ndef twoSum(nums: List[int], target: int) -> List[int]:\n    pass\n",
            "javascript": "function twoSum(nums, target) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        return new int[]{};\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"nums": [2, 7, 11, 15], "target": 9}, "expected": [0, 1], "is_hidden": False},
            {"input": {"nums": [3, 2, 4], "target": 6}, "expected": [1, 2], "is_hidden": False},
            {"input": {"nums": [3, 3], "target": 6}, "expected": [0, 1], "is_hidden": True},
        ],
    },
    {
        "slug": "best-time-to-buy-and-sell-stock",
        "title": "Best Time to Buy and Sell Stock",
        "difficulty": "Easy",
        "category": "Arrays",
        "tags": ["Array", "Dynamic Programming"],
        "description": (
            "Given an array `prices` where `prices[i]` is the price of a given stock on the "
            "`i`th day, maximize your profit by choosing a single day to buy one stock and "
            "a future day to sell it. Return the maximum profit, or `0` if none is possible."
        ),
        "constraints": ["1 <= prices.length <= 10^5", "0 <= prices[i] <= 10^4"],
        "examples": [
            {"input": "prices = [7, 1, 5, 3, 6, 4]", "output": "5"},
            {"input": "prices = [7, 6, 4, 3, 1]", "output": "0"},
        ],
        "starter_code": {
            "python": "from typing import List\n\ndef maxProfit(prices: List[int]) -> int:\n    pass\n",
            "javascript": "function maxProfit(prices) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public int maxProfit(int[] prices) {\n        return 0;\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"prices": [7, 1, 5, 3, 6, 4]}, "expected": 5, "is_hidden": False},
            {"input": {"prices": [7, 6, 4, 3, 1]}, "expected": 0, "is_hidden": False},
            {"input": {"prices": [2, 4, 1]}, "expected": 2, "is_hidden": True},
        ],
    },
    {
        "slug": "contains-duplicate",
        "title": "Contains Duplicate",
        "difficulty": "Easy",
        "category": "Hashing",
        "tags": ["Array", "Hash Table", "Sorting"],
        "description": (
            "Given an integer array `nums`, return `true` if any value appears at least twice "
            "in the array, and return `false` if every element is distinct."
        ),
        "constraints": ["1 <= nums.length <= 10^5", "-10^9 <= nums[i] <= 10^9"],
        "examples": [
            {"input": "nums = [1, 2, 3, 1]", "output": "true"},
            {"input": "nums = [1, 2, 3, 4]", "output": "false"},
        ],
        "starter_code": {
            "python": "from typing import List\n\ndef containsDuplicate(nums: List[int]) -> bool:\n    pass\n",
            "javascript": "function containsDuplicate(nums) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public boolean containsDuplicate(int[] nums) {\n        return false;\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"nums": [1, 2, 3, 1]}, "expected": True, "is_hidden": False},
            {"input": {"nums": [1, 2, 3, 4]}, "expected": False, "is_hidden": False},
            {"input": {"nums": [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]}, "expected": True, "is_hidden": True},
        ],
    },
    {
        "slug": "valid-anagram",
        "title": "Valid Anagram",
        "difficulty": "Easy",
        "category": "Strings",
        "tags": ["Hash Table", "String", "Sorting"],
        "description": (
            "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, "
            "and `false` otherwise."
        ),
        "constraints": ["1 <= s.length, t.length <= 5 * 10^4", "s and t consist of lowercase English letters."],
        "examples": [
            {"input": 's = "anagram", t = "nagaram"', "output": "true"},
            {"input": 's = "rat", t = "car"', "output": "false"},
        ],
        "starter_code": {
            "python": "def isAnagram(s: str, t: str) -> bool:\n    pass\n",
            "javascript": "function isAnagram(s, t) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public boolean isAnagram(String s, String t) {\n        return false;\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"s": "anagram", "t": "nagaram"}, "expected": True, "is_hidden": False},
            {"input": {"s": "rat", "t": "car"}, "expected": False, "is_hidden": False},
            {"input": {"s": "a", "t": "ab"}, "expected": False, "is_hidden": True},
        ],
    },
    {
        "slug": "valid-palindrome",
        "title": "Valid Palindrome",
        "difficulty": "Easy",
        "category": "Two Pointers",
        "tags": ["Two Pointers", "String"],
        "description": (
            "A phrase is a palindrome if, after converting all uppercase letters into lowercase "
            "letters and removing all non-alphanumeric characters, it reads the same forward and "
            "backward. Given a string `s`, return `true` if it is a palindrome."
        ),
        "constraints": ["1 <= s.length <= 2 * 10^5"],
        "examples": [
            {"input": 's = "A man, a plan, a canal: Panama"', "output": "true"},
            {"input": 's = "race a car"', "output": "false"},
        ],
        "starter_code": {
            "python": "def isPalindrome(s: str) -> bool:\n    pass\n",
            "javascript": "function isPalindrome(s) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public boolean isPalindrome(String s) {\n        return false;\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"s": "A man, a plan, a canal: Panama"}, "expected": True, "is_hidden": False},
            {"input": {"s": "race a car"}, "expected": False, "is_hidden": False},
            {"input": {"s": " "}, "expected": True, "is_hidden": True},
        ],
    },
    {
        "slug": "valid-parentheses",
        "title": "Valid Parentheses",
        "difficulty": "Easy",
        "category": "Stacks",
        "tags": ["String", "Stack"],
        "description": (
            "Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, "
            "determine if the input string is valid. Every open bracket must be closed by the "
            "same type of bracket in the correct order."
        ),
        "constraints": ["1 <= s.length <= 10^4"],
        "examples": [
            {"input": 's = "()[]{}"', "output": "true"},
            {"input": 's = "(]"', "output": "false"},
        ],
        "starter_code": {
            "python": "def isValid(s: str) -> bool:\n    pass\n",
            "javascript": "function isValid(s) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public boolean isValid(String s) {\n        return false;\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"s": "()[]{}"}, "expected": True, "is_hidden": False},
            {"input": {"s": "(]"}, "expected": False, "is_hidden": False},
            {"input": {"s": "([{}])"}, "expected": True, "is_hidden": True},
        ],
    },
    {
        "slug": "maximum-subarray",
        "title": "Maximum Subarray",
        "difficulty": "Medium",
        "category": "Arrays",
        "tags": ["Array", "Divide and Conquer", "Dynamic Programming"],
        "description": (
            "Given an integer array `nums`, find the contiguous subarray with the largest sum, "
            "and return its sum (Kadane's algorithm)."
        ),
        "constraints": ["1 <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4"],
        "examples": [
            {"input": "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]", "output": "6"},
            {"input": "nums = [1]", "output": "1"},
        ],
        "starter_code": {
            "python": "from typing import List\n\ndef maxSubArray(nums: List[int]) -> int:\n    pass\n",
            "javascript": "function maxSubArray(nums) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public int maxSubArray(int[] nums) {\n        return 0;\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"nums": [-2, 1, -3, 4, -1, 2, 1, -5, 4]}, "expected": 6, "is_hidden": False},
            {"input": {"nums": [1]}, "expected": 1, "is_hidden": False},
            {"input": {"nums": [5, 4, -1, 7, 8]}, "expected": 23, "is_hidden": True},
        ],
    },
    {
        "slug": "product-of-array-except-self",
        "title": "Product of Array Except Self",
        "difficulty": "Medium",
        "category": "Arrays",
        "tags": ["Array", "Prefix Sum"],
        "description": (
            "Given an integer array `nums`, return an array `answer` such that `answer[i]` is "
            "equal to the product of all the elements of `nums` except `nums[i]`. "
            "Solve it in O(n) time without using the division operation."
        ),
        "constraints": ["2 <= nums.length <= 10^5", "-30 <= nums[i] <= 30"],
        "examples": [
            {"input": "nums = [1, 2, 3, 4]", "output": "[24, 12, 8, 6]"},
            {"input": "nums = [-1, 1, 0, -3, 3]", "output": "[0, 0, 9, 0, 0]"},
        ],
        "starter_code": {
            "python": "from typing import List\n\ndef productExceptSelf(nums: List[int]) -> List[int]:\n    pass\n",
            "javascript": "function productExceptSelf(nums) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        return new int[]{};\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"nums": [1, 2, 3, 4]}, "expected": [24, 12, 8, 6], "is_hidden": False},
            {"input": {"nums": [-1, 1, 0, -3, 3]}, "expected": [0, 0, 9, 0, 0], "is_hidden": False},
        ],
    },
    {
        "slug": "longest-common-prefix",
        "title": "Longest Common Prefix",
        "difficulty": "Easy",
        "category": "Strings",
        "tags": ["String", "Trie"],
        "description": (
            "Write a function to find the longest common prefix string amongst an array of strings. "
            "If there is no common prefix, return an empty string."
        ),
        "constraints": ["1 <= strs.length <= 200", "0 <= strs[i].length <= 200"],
        "examples": [
            {"input": 'strs = ["flower", "flow", "flight"]', "output": '"fl"'},
            {"input": 'strs = ["dog", "racecar", "car"]', "output": '""'},
        ],
        "starter_code": {
            "python": "from typing import List\n\ndef longestCommonPrefix(strs: List[str]) -> str:\n    pass\n",
            "javascript": "function longestCommonPrefix(strs) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public String longestCommonPrefix(String[] strs) {\n        return \"\";\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"strs": ["flower", "flow", "flight"]}, "expected": "fl", "is_hidden": False},
            {"input": {"strs": ["dog", "racecar", "car"]}, "expected": "", "is_hidden": False},
        ],
    },
    {
        "slug": "group-anagrams",
        "title": "Group Anagrams",
        "difficulty": "Medium",
        "category": "Hashing",
        "tags": ["Array", "Hash Table", "String", "Sorting"],
        "description": (
            "Given an array of strings `strs`, group the anagrams together. "
            "You can return the answer in any order."
        ),
        "constraints": ["1 <= strs.length <= 10^4", "0 <= strs[i].length <= 100"],
        "examples": [
            {
                "input": 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]',
                "output": '[["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]',
            }
        ],
        "starter_code": {
            "python": "from typing import List\n\ndef groupAnagrams(strs: List[str]) -> List[List[str]]:\n    pass\n",
            "javascript": "function groupAnagrams(strs) {\n  // Write your solution here\n}\n",
            "java": "import java.util.*;\nclass Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        return new ArrayList<>();\n    }\n}\n",
        },
        "test_cases": [
            {
                "input": {"strs": ["eat", "tea", "tan", "ate", "nat", "bat"]},
                "expected": [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
                "is_hidden": False,
            },
            {"input": {"strs": [""]}, "expected": [[""]], "is_hidden": True},
        ],
    },
    {
        "slug": "top-k-frequent-elements",
        "title": "Top K Frequent Elements",
        "difficulty": "Medium",
        "category": "Hashing",
        "tags": ["Array", "Hash Table", "Heap", "Bucket Sort"],
        "description": (
            "Given an integer array `nums` and an integer `k`, return the `k` most frequent "
            "elements. You may return the answer in any order. Aim for better than O(n log n) time."
        ),
        "constraints": ["1 <= nums.length <= 10^5", "1 <= k <= number of unique elements"],
        "examples": [
            {"input": "nums = [1, 1, 1, 2, 2, 3], k = 2", "output": "[1, 2]"},
            {"input": "nums = [1], k = 1", "output": "[1]"},
        ],
        "starter_code": {
            "python": "from typing import List\n\ndef topKFrequent(nums: List[int], k: int) -> List[int]:\n    pass\n",
            "javascript": "function topKFrequent(nums, k) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        return new int[]{};\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"nums": [1, 1, 1, 2, 2, 3], "k": 2}, "expected": [1, 2], "is_hidden": False},
            {"input": {"nums": [1], "k": 1}, "expected": [1], "is_hidden": False},
        ],
    },
    {
        "slug": "container-with-most-water",
        "title": "Container With Most Water",
        "difficulty": "Medium",
        "category": "Two Pointers",
        "tags": ["Array", "Two Pointers", "Greedy"],
        "description": (
            "You are given an integer array `height` of length `n`. Find two lines that together "
            "with the x-axis form a container, such that the container contains the most water."
        ),
        "constraints": ["n == height.length", "2 <= n <= 10^5", "0 <= height[i] <= 10^4"],
        "examples": [
            {"input": "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]", "output": "49"},
            {"input": "height = [1, 1]", "output": "1"},
        ],
        "starter_code": {
            "python": "from typing import List\n\ndef maxArea(height: List[int]) -> int:\n    pass\n",
            "javascript": "function maxArea(height) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public int maxArea(int[] height) {\n        return 0;\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"height": [1, 8, 6, 2, 5, 4, 8, 3, 7]}, "expected": 49, "is_hidden": False},
            {"input": {"height": [1, 1]}, "expected": 1, "is_hidden": False},
        ],
    },
    {
        "slug": "3sum",
        "title": "3Sum",
        "difficulty": "Medium",
        "category": "Two Pointers",
        "tags": ["Array", "Two Pointers", "Sorting"],
        "description": (
            "Given an integer array `nums`, return all unique triplets `[nums[i], nums[j], nums[k]]` "
            "such that `i != j`, `i != k`, `j != k`, and `nums[i] + nums[j] + nums[k] == 0`."
        ),
        "constraints": ["3 <= nums.length <= 3000", "-10^5 <= nums[i] <= 10^5"],
        "examples": [
            {"input": "nums = [-1, 0, 1, 2, -1, -4]", "output": "[[-1, -1, 2], [-1, 0, 1]]"},
            {"input": "nums = [0, 1, 1]", "output": "[]"},
        ],
        "starter_code": {
            "python": "from typing import List\n\ndef threeSum(nums: List[int]) -> List[List[int]]:\n    pass\n",
            "javascript": "function threeSum(nums) {\n  // Write your solution here\n}\n",
            "java": "import java.util.*;\nclass Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        return new ArrayList<>();\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"nums": [-1, 0, 1, 2, -1, -4]}, "expected": [[-1, -1, 2], [-1, 0, 1]], "is_hidden": False},
            {"input": {"nums": [0, 1, 1]}, "expected": [], "is_hidden": False},
        ],
    },
    {
        "slug": "longest-substring-without-repeating-characters",
        "title": "Longest Substring Without Repeating Characters",
        "difficulty": "Medium",
        "category": "Sliding Window",
        "tags": ["Hash Table", "String", "Sliding Window"],
        "description": (
            "Given a string `s`, find the length of the longest substring without repeating characters."
        ),
        "constraints": ["0 <= s.length <= 5 * 10^4"],
        "examples": [
            {"input": 's = "abcabcbb"', "output": "3"},
            {"input": 's = "bbbbb"', "output": "1"},
            {"input": 's = "pwwkew"', "output": "3"},
        ],
        "starter_code": {
            "python": "def lengthOfLongestSubstring(s: str) -> int:\n    pass\n",
            "javascript": "function lengthOfLongestSubstring(s) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        return 0;\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"s": "abcabcbb"}, "expected": 3, "is_hidden": False},
            {"input": {"s": "bbbbb"}, "expected": 1, "is_hidden": False},
            {"input": {"s": "pwwkew"}, "expected": 3, "is_hidden": True},
        ],
    },
    {
        "slug": "minimum-size-subarray-sum",
        "title": "Minimum Size Subarray Sum",
        "difficulty": "Medium",
        "category": "Sliding Window",
        "tags": ["Array", "Sliding Window", "Binary Search"],
        "description": (
            "Given an array of positive integers `nums` and a positive integer `target`, "
            "return the minimal length of a contiguous subarray whose sum is greater than "
            "or equal to `target`. Return `0` if no such subarray exists."
        ),
        "constraints": ["1 <= target <= 10^9", "1 <= nums.length <= 10^5", "1 <= nums[i] <= 10^4"],
        "examples": [
            {"input": "target = 7, nums = [2, 3, 1, 2, 4, 3]", "output": "2"},
            {"input": "target = 11, nums = [1, 1, 1, 1, 1, 1, 1, 1]", "output": "0"},
        ],
        "starter_code": {
            "python": "from typing import List\n\ndef minSubArrayLen(target: int, nums: List[int]) -> int:\n    pass\n",
            "javascript": "function minSubArrayLen(target, nums) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public int minSubArrayLen(int target, int[] nums) {\n        return 0;\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"target": 7, "nums": [2, 3, 1, 2, 4, 3]}, "expected": 2, "is_hidden": False},
            {"input": {"target": 11, "nums": [1, 1, 1, 1, 1, 1, 1, 1]}, "expected": 0, "is_hidden": False},
        ],
    },
    {
        "slug": "reverse-linked-list",
        "title": "Reverse Linked List",
        "difficulty": "Easy",
        "category": "Linked Lists",
        "tags": ["Linked List", "Recursion"],
        "description": (
            "Given the `head` of a singly linked list, reverse the list, and return the reversed list."
        ),
        "constraints": ["0 <= number of nodes <= 5000", "-5000 <= Node.val <= 5000"],
        "examples": [
            {"input": "head = [1, 2, 3, 4, 5]", "output": "[5, 4, 3, 2, 1]"},
            {"input": "head = [1, 2]", "output": "[2, 1]"},
        ],
        "starter_code": {
            "python": "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef reverseList(head):\n    pass\n",
            "javascript": "function reverseList(head) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public ListNode reverseList(ListNode head) {\n        return null;\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"head": [1, 2, 3, 4, 5]}, "expected": [5, 4, 3, 2, 1], "is_hidden": False},
            {"input": {"head": [1, 2]}, "expected": [2, 1], "is_hidden": False},
            {"input": {"head": []}, "expected": [], "is_hidden": True},
        ],
    },
    {
        "slug": "linked-list-cycle",
        "title": "Linked List Cycle",
        "difficulty": "Easy",
        "category": "Linked Lists",
        "tags": ["Linked List", "Two Pointers"],
        "description": (
            "Given `head`, the head of a linked list, determine if the linked list has a cycle in it "
            "using O(1) extra memory (Floyd's tortoise and hare algorithm)."
        ),
        "constraints": ["0 <= number of nodes <= 10^4", "-10^5 <= Node.val <= 10^5"],
        "examples": [
            {"input": "head = [3, 2, 0, -4], pos = 1", "output": "true"},
            {"input": "head = [1], pos = -1", "output": "false"},
        ],
        "starter_code": {
            "python": "def hasCycle(head) -> bool:\n    pass\n",
            "javascript": "function hasCycle(head) {\n  // Write your solution here\n}\n",
            "java": "public class Solution {\n    public boolean hasCycle(ListNode head) {\n        return false;\n    }\n}\n",
        },
        "test_cases": [
            {"input": {"head": [3, 2, 0, -4], "pos": 1}, "expected": True, "is_hidden": False},
            {"input": {"head": [1], "pos": -1}, "expected": False, "is_hidden": False},
        ],
    },
    {
        "slug": "merge-intervals",
        "title": "Merge Intervals",
        "difficulty": "Medium",
        "category": "Arrays",
        "tags": ["Array", "Sorting"],
        "description": (
            "Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all "
            "overlapping intervals, and return an array of the non-overlapping intervals that cover "
            "all the intervals in the input."
        ),
        "constraints": ["1 <= intervals.length <= 10^4", "intervals[i].length == 2"],
        "examples": [
            {"input": "intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]", "output": "[[1, 6], [8, 10], [15, 18]]"},
            {"input": "intervals = [[1, 4], [4, 5]]", "output": "[[1, 5]]"},
        ],
        "starter_code": {
            "python": "from typing import List\n\ndef merge(intervals: List[List[int]]) -> List[List[int]]:\n    pass\n",
            "javascript": "function merge(intervals) {\n  // Write your solution here\n}\n",
            "java": "class Solution {\n    public int[][] merge(int[][] intervals) {\n        return new int[][]{};\n    }\n}\n",
        },
        "test_cases": [
            {
                "input": {"intervals": [[1, 3], [2, 6], [8, 10], [15, 18]]},
                "expected": [[1, 6], [8, 10], [15, 18]],
                "is_hidden": False,
            },
            {"input": {"intervals": [[1, 4], [4, 5]]}, "expected": [[1, 5]], "is_hidden": False},
        ],
    },
]


def load_problems(file_path: str | None) -> List[Dict[str, Any]]:
    if not file_path:
        return STARTER_PROBLEMS
    path = Path(file_path)
    if not path.exists():
        raise FileNotFoundError(f"Problems file not found: {path}")
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, list):
        raise ValueError("Problems JSON file must contain a top-level list of problem objects.")
    return data


def seed_problems(database_url: str, problems: List[Dict[str, Any]]) -> None:
    normalized_url = normalize_database_url(database_url)
    engine = create_engine(normalized_url, pool_pre_ping=True)
    Base.metadata.create_all(bind=engine)

    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = SessionLocal()
    inserted = 0
    skipped = 0

    try:
        existing_slugs = {row[0] for row in db.query(Problem.slug).all()}

        for item in problems:
            slug = item["slug"].strip()
            if slug in existing_slugs:
                skipped += 1
                continue

            problem = Problem(
                slug=slug,
                title=item["title"],
                difficulty=item["difficulty"],
                category=item.get("category", "General"),
                tags=item.get("tags", []),
                description=item["description"],
                constraints=item.get("constraints", []),
                examples=item.get("examples", []),
                starter_code=item.get("starter_code", {}),
                test_cases=item.get("test_cases", []),
                time_limit_ms=item.get("time_limit_ms", 2000),
                memory_limit_mb=item.get("memory_limit_mb", 256),
            )
            db.add(problem)
            existing_slugs.add(slug)
            inserted += 1

        db.commit()
        total = db.query(Problem).count()
        print(f"Seed complete -> inserted: {inserted}, skipped: {skipped}, total problems: {total}")
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()
        engine.dispose()


def main() -> None:
    parser = argparse.ArgumentParser(description="Seed coding problems into SkillForge PostgreSQL.")
    parser.add_argument(
        "--file",
        dest="file_path",
        default=None,
        help="Optional path to a JSON file containing a list of problem objects.",
    )
    args = parser.parse_args()

    raw_url = os.getenv("DATABASE_URL") or settings.SQLALCHEMY_DATABASE_URI
    problems = load_problems(args.file_path)
    seed_problems(raw_url, problems)


if __name__ == "__main__":
    main()
