package com.avltree.avlbackend.service;

import com.avltree.avlbackend.model.NodeDTO;
import com.avltree.avlbackend.model.TreeNode;
import com.avltree.avlbackend.model.TreeResponse;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AVLTreeService {

    private TreeNode root = null;
    private final List<String> lastRotations = new ArrayList<>();

    // ── height helpers ───────────────────────────────────────────────────────

    private int height(TreeNode n) {
        return n == null ? 0 : n.height;
    }

    private void updateHeight(TreeNode n) {
        n.height = 1 + Math.max(height(n.left), height(n.right));
    }

    private int balanceFactor(TreeNode n) {
        return n == null ? 0 : height(n.left) - height(n.right);
    }

    // ── rotations ────────────────────────────────────────────────────────────

    private TreeNode rotateRight(TreeNode y) {
        TreeNode x = y.left;
        TreeNode T2 = x.right;
        x.right = y;
        y.left = T2;
        updateHeight(y);
        updateHeight(x);
        lastRotations.add("RIGHT:" + y.value);
        return x;
    }

    private TreeNode rotateLeft(TreeNode x) {
        TreeNode y = x.right;
        TreeNode T2 = y.left;
        y.left = x;
        x.right = T2;
        updateHeight(x);
        updateHeight(y);
        lastRotations.add("LEFT:" + x.value);
        return y;
    }

    private TreeNode rebalance(TreeNode n) {
        updateHeight(n);
        int bf = balanceFactor(n);

        // Left-Left
        if (bf > 1 && balanceFactor(n.left) >= 0) {
            lastRotations.add("LL:" + n.value);
            return rotateRight(n);
        }
        // Left-Right
        if (bf > 1 && balanceFactor(n.left) < 0) {
            lastRotations.add("LR:" + n.value);
            n.left = rotateLeft(n.left);
            return rotateRight(n);
        }
        // Right-Right
        if (bf < -1 && balanceFactor(n.right) <= 0) {
            lastRotations.add("RR:" + n.value);
            return rotateLeft(n);
        }
        // Right-Left
        if (bf < -1 && balanceFactor(n.right) > 0) {
            lastRotations.add("RL:" + n.value);
            n.right = rotateRight(n.right);
            return rotateLeft(n);
        }
        return n;
    }

    // ── insert ───────────────────────────────────────────────────────────────

    private TreeNode insert(TreeNode node, int value) {
        if (node == null) return new TreeNode(value);
        if (value < node.value)      node.left  = insert(node.left, value);
        else if (value > node.value) node.right = insert(node.right, value);
        else return node; // duplicate – ignore
        return rebalance(node);
    }

    // ── delete ───────────────────────────────────────────────────────────────

    private TreeNode minNode(TreeNode n) {
        while (n.left != null) n = n.left;
        return n;
    }

    private TreeNode delete(TreeNode node, int value) {
        if (node == null) return null;
        if (value < node.value)      node.left  = delete(node.left, value);
        else if (value > node.value) node.right = delete(node.right, value);
        else {
            if (node.left == null)  return node.right;
            if (node.right == null) return node.left;
            TreeNode successor = minNode(node.right);
            node.value = successor.value;
            node.right = delete(node.right, successor.value);
        }
        return rebalance(node);
    }

    // ── traversals ───────────────────────────────────────────────────────────

    private void preorder(TreeNode node, List<Integer> result) {
        if (node == null) return;
        result.add(node.value);
        preorder(node.left, result);
        preorder(node.right, result);
    }

    private void inorder(TreeNode node, List<Integer> result) {
        if (node == null) return;
        inorder(node.left, result);
        result.add(node.value);
        inorder(node.right, result);
    }

    private void postorder(TreeNode node, List<Integer> result) {
        if (node == null) return;
        postorder(node.left, result);
        postorder(node.right, result);
        result.add(node.value);
    }

    // ── DTO conversion ───────────────────────────────────────────────────────

    private NodeDTO toDTO(TreeNode node) {
        if (node == null) return null;
        return new NodeDTO(node.value, node.height, toDTO(node.left), toDTO(node.right));
    }

    // ── public API ───────────────────────────────────────────────────────────

    public TreeResponse insert(int value) {
        lastRotations.clear();
        root = insert(root, value);
        TreeResponse res = new TreeResponse();
        res.setRoot(toDTO(root));
        res.setRotations(new ArrayList<>(lastRotations));
        return res;
    }

    public TreeResponse delete(int value) {
        lastRotations.clear();
        root = delete(root, value);
        TreeResponse res = new TreeResponse();
        res.setRoot(toDTO(root));
        res.setRotations(new ArrayList<>(lastRotations));
        return res;
    }

    public TreeResponse traversal(String type) {
        List<Integer> result = new ArrayList<>();
        switch (type.toLowerCase()) {
            case "inorder"   -> inorder(root, result);
            case "postorder" -> postorder(root, result);
            default          -> preorder(root, result);
        }
        TreeResponse res = new TreeResponse();
        res.setRoot(toDTO(root));
        res.setTraversal(result);
        return res;
    }

    public TreeResponse search(int value) {
        TreeNode cur = root;
        boolean found = false;
        while (cur != null) {
            if (value == cur.value) { found = true; break; }
            cur = value < cur.value ? cur.left : cur.right;
        }
        TreeResponse res = new TreeResponse();
        res.setRoot(toDTO(root));
        res.setMessage(found ? "Found: " + value : "Not found: " + value);
        return res;
    }

    public TreeResponse clear() {
        root = null;
        TreeResponse res = new TreeResponse();
        res.setRoot(null);
        res.setMessage("Tree cleared");
        return res;
    }
}
