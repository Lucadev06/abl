package com.avltree.avlbackend.model;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class NodeDTO {
    private int value;
    private int height;
    private NodeDTO left;
    private NodeDTO right;

    public NodeDTO(int value, int height, NodeDTO left, NodeDTO right) {
        this.value = value;
        this.height = height;
        this.left = left;
        this.right = right;
    }

    public int getValue() { return value; }
    public int getHeight() { return height; }
    public NodeDTO getLeft() { return left; }
    public NodeDTO getRight() { return right; }
}
