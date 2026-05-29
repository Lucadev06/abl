package com.avltree.avlbackend.model;

public class TreeNode {
    public int value;
    public int height;
    public TreeNode left;
    public TreeNode right;

    public TreeNode(int value) {
        this.value = value;
        this.height = 1;
        this.left = null;
        this.right = null;
    }
}
